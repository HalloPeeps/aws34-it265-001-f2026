const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const MAX_PLAYERS = 2;
const LOBBY_DROP_MS = 60_000;      // free a disconnected player's slot in the lobby after this long
const ROOM_IDLE_MS = 10 * 60_000;  // delete rooms whose host has been gone this long

const PAGES = { '/': 'play.html', '/host': 'host.html' };

function lanIp() {
  for (const list of Object.values(os.networkInterfaces())) {
    for (const i of list || []) if (i.family === 'IPv4' && !i.internal) return i.address;
  }
  return 'localhost';
}

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/info') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ lanUrl: `http://${lanIp()}:${PORT}` }));
  }
  const file = PAGES[url];
  if (!file) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(__dirname, 'public', file), (err, data) => {
    if (err) { res.writeHead(500); return res.end('Error'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

// ---------- Rooms ----------
const rooms = new Map();

function makeCode() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // no I or O
  let code;
  do {
    code = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function createRoom() {
  const room = {
    code: makeCode(),
    hostKey: crypto.randomUUID(),
    host: null,
    hostGoneAt: null,
    players: [], // { id, name, ws, connected, dropTimer }
    phase: 'LOBBY',
  };
  rooms.set(room.code, room);
  return room;
}

function publicState(room) {
  return {
    type: 'state',
    code: room.code,
    phase: room.phase,
    maxPlayers: MAX_PLAYERS,
    players: room.players.map((p, i) => ({
      id: p.id, name: p.name, connected: p.connected, isLeader: i === 0,
    })),
  };
}

function send(ws, msg) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(msg));
}

function broadcast(room) {
  const state = publicState(room);
  send(room.host, state);
  for (const p of room.players) send(p.ws, state);
}

function cleanName(raw) {
  return String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 12);
}

function removePlayer(room, player) {
  clearTimeout(player.dropTimer);
  room.players = room.players.filter(p => p !== player);
  broadcast(room);
}

// ---------- WebSocket ----------
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.ctx = {}; // { role: 'host'|'player', room, player }

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    handle(ws, msg);
  });

  ws.on('close', () => {
    const { role, room, player } = ws.ctx;
    if (!room) return;
    if (role === 'host' && room.host === ws) {
      room.host = null;
      room.hostGoneAt = Date.now();
    } else if (role === 'player' && player && player.ws === ws) {
      player.ws = null;
      player.connected = false;
      if (room.phase === 'LOBBY') {
        player.dropTimer = setTimeout(() => removePlayer(room, player), LOBBY_DROP_MS);
      }
      broadcast(room);
    }
  });
});

function handle(ws, msg) {
  const err = (message) => send(ws, { type: 'error', message });

  switch (msg.type) {
    case 'ping':
      send(ws, { type: 'pong' });
      break;
      
    case 'hostCreate': {
      const room = createRoom();
      room.host = ws;
      ws.ctx = { role: 'host', room };
      send(ws, { type: 'hosted', code: room.code, hostKey: room.hostKey });
      broadcast(room);
      break;
    }

    case 'hostResume': {
      const room = rooms.get(String(msg.code || '').toUpperCase());
      if (!room || room.hostKey !== msg.hostKey) return err('Room not found');
      if (room.host && room.host !== ws) room.host.close();
      room.host = ws;
      room.hostGoneAt = null;
      ws.ctx = { role: 'host', room };
      send(ws, { type: 'hosted', code: room.code, hostKey: room.hostKey });
      broadcast(room);
      break;
    }

    case 'join': {
      const room = rooms.get(String(msg.code || '').toUpperCase());
      if (!room) return err('Room not found');

      let player = msg.playerId && room.players.find(p => p.id === msg.playerId);
      if (player) {
        // Reconnect to an existing slot
        clearTimeout(player.dropTimer);
        if (player.ws && player.ws !== ws) player.ws.close();
        player.ws = ws;
        player.connected = true;
      } else {
        if (room.phase !== 'LOBBY') return err('Game already in progress');
        if (room.players.length >= MAX_PLAYERS) return err('Room is full');
        const name = cleanName(msg.name);
        if (!name) return err('Enter a name');
        player = { id: crypto.randomUUID(), name, ws, connected: true, dropTimer: null };
        room.players.push(player);
      }
      ws.ctx = { role: 'player', room, player };
      send(ws, { type: 'joined', code: room.code, playerId: player.id, name: player.name });
      broadcast(room);
      break;
    }

    case 'start': {
      const { role, room, player } = ws.ctx;
      if (role !== 'player' || !room) return;
      if (room.players[0] !== player) return err('Only the leader can start');
      if (room.phase !== 'LOBBY') return;
      if (room.players.length < MAX_PLAYERS || !room.players.every(p => p.connected)) {
        return err('Waiting for both players');
      }
      room.phase = 'DEAL'; // game loop begins here
      broadcast(room);
      break;
    }

    case 'leave': {
      const { role, room, player } = ws.ctx;
      if (role !== 'player' || !room || room.phase !== 'LOBBY') return;
      removePlayer(room, player);
      ws.ctx = {};
      send(ws, { type: 'left' });
      break;
    }
  }
}

// Heartbeat: drop dead sockets so phones that vanish are marked disconnected
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; }
    ws.isAlive = false;
    ws.ping();
  }
}, 15_000);

// Clean up abandoned rooms
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (room.hostGoneAt && now - room.hostGoneAt > ROOM_IDLE_MS) {
      for (const p of room.players) { clearTimeout(p.dropTimer); if (p.ws) p.ws.close(); }
      rooms.delete(code);
    }
  }
}, 60_000);

server.listen(PORT, () => {
  console.log(`Host screen:  http://localhost:${PORT}/host`);
  console.log(`Players join: http://${lanIp()}:${PORT}`);
});

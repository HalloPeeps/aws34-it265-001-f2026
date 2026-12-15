# Game Design Document

>**Game Design Document Outline**

*A game design document is a blueprint from which a game is to be built.  As such, every single detail necessary to build the game should be addressed.  The larger the team and the longer the design and development cycle, the more critical is the need.  For your purpose, the intent is to capture as much as possible of your design.  I want you to think big…bigger than what you are able to develop.  I also want you to be clear about what the software delivers and what the design entails.  My recommendation is that you define the ultimate game and then clarify what it is that you have developed.  If you are finding it too difficult to do that, you may produce too documents.*

## Overview

### Game Concept
> I wanted a 1v1 game that mixes minigames, like mario party and warioware, and card games, like pokemon or megic the gathering. Players will use cards to sabotage each other's controls or screens and then both players will need to play the minigame with the handicaps.
### Genre
> 1v1 Strategy Microgame Card Battler
### Target Audience
> I'd say people who enjoy party games would have a fun time playing this game.
### Game Flow Summary
How does the player move through the game.   Both through framing interface and the game itself.
> Players will link into a room and the game will begin. The round's minigame is revealed with rules, how to play, and how to win, a coin toss will decide who goes first and players  take turns playing cards from their hands. A turn ends when both players press "End turn?". Both players play the minigame. Results are shown, lives are altered, and the cleanup runs before the next round.

### Look and Feel
What is the basic look and feel of the game?  What is the visual style?
> The game has a silly, almost idiotic style to suit the very unserious nature of the game. I boiled a lot of the line work so that it looks almost unstable.

## Gameplay and Mechanics

### Gameplay
#### Game progression
> There is not story to progress, this is just a quick 1v1 game users can play to pass time. 
#### Mission/challenge Structure
> There are no missions, but there are challenges for each minigame (being decided by your opponent) A player can face a minigame with a combination of handicaps
#### Puzzle Structure
> There are no puzzles in this game
#### Objectives
What are the objectives of the game?
> Be the last player with lives remaining. Scoring higher than the opponent during the minigames ensures that you dont lose a life.
#### Play Flow
How does the game flow for the game player?
>The round's minigame is revealed.
>Both players press "I'm ready".
>A coin toss decides who takes the first turn.
>Players take turns playing cards. A turn ends when both players press "End turn?".
>Both players play the minigame at the same time.
>A results screen shows scores and the life changes.
>Cleanup removes the restrictions, hands are topped up and the next round begins.
>When a player reaches zero lives, a game over screen appears and both players return to the title screen after a few seconds.

### Mechanics
What are the rules to the game, both implicit and explicit.  This is the model of the universe that the game works under.  Think of it as a simulation of a world, how do all the pieces interact?  This actually can be a very large section.
#### Physics
How does the physical universe work?
>There are no physics. The only physical feeling elements are the cursor effects and screen effects.

#### Movement
>There is no character movement. Maybe the mouse counts, but the only thing that changes for it is sensitivity.

#### Objects
How to pick them up and move them?
>The main objects are cards, the deck, each player's hand and each player's table. Players pick up and use cards with the mouse by clicking them in their hand. They can click a card on the table to turn them.

#### Actions
including whatever switches and buttons, are used, interacting with objects, and what means of communication are used.
>Players click cards to play them, click buttons such as "I'm ready", "End turn?" and "Done", and click and drag the mouse to draw, and type in the keyboard to type.

#### Combat
If there is combat or even conflict, how is this specifically modeled?
>Conflict is modeled in 2 phases. The card phase where players use cards against each other according to what the minigame shows them, and the minigame phase, where players try to outperform the other player despite the restrictions placed on them.

#### Economy
What is the economy of the game? How does it work?
>The economy is lives and cards. Players can save cards in their hands, although it may mean the opponent has a better chance at winning, or they can gamble their lives by placing 3 restrictions on themselves. Players decide whether to hold a card for a better moment or play it now.

#### Screen Flow
A graphical description of how each screen is related to every other and a description of the purpose of each screen.
>Title screen, then the lobby, where a player creates or joins a session, then once in the game, the reveal, the cards, then the minigame, which loops until someone is out of lives.

### Game Options
What are the options and how do they affect gameplay and mechanics?
>Aside from the economy, which explains how players can play the game, there are no game options. Players can lower the volume to hurt their ears less if that counts.

### Replay and Savings
>There is no save and replay file, if a player disconnects, the game ends and the screen returns to the title.

### Cheats and Easter Eggs
>I've included a 1 out of 10 chance some really really bad music plays instead of pure white noise, and 1/6 schizophrenia hallucinations is an edited image of my friend.

## The Story, Setting, and Character
### Story and Narrative
>Includes back story, plot elements, game progression, and cut scenes.  Cut scenes descriptions include the actors, the setting, and the storyboard or script.

### Game World
>The game is an abstract table if that counts.
#### General look and feel of the World
>The look and feel of the table should be slightly klutzy. The game is purely for humor, so nothing serious should be anticipated from the elements.

#### Areas
including the general description and physical characteristics as well as how it relates to the rest of the world (what levels use it, how it connects to other areas).
>The only connected areas is the title screen to the lobby, and the table to the minigame. There are no levels in the game.

### Characters
Each character should include the back story, personality, appearance, animations, abilities, relevance to the story and relationship to other characters.
>There are no characters in this game. The cards however, do show personality, like schizophrenia is a brain going haywire, and nuh-uh is a giant middle finger.

## Levels
### Playing Levels
Each level should include a synopsis, the required introductory material (and how it is provided), the objectives, and the details of what happens in the level.  Depending on the game, this may include the physical description of the map, the critical path that the player needs to take, and what encounters are important or incidental.
> erm. Maybe we can consider the minigames to be the levels.
### Training level
> Each minigame shows its rules, how to play and how to win on the reveal screen before it starts.

## Interface
### Visual System
If you have a HUD, what is on it?  What menus are you displaying? What is the camera model?
>The screen shows each player's hand and table, the deck pile, both players' lives, the current phase and an action button that changes with the phase (ready, end turn, done). A Lives counter shows the player's own lives at the top left, and the opponent's lives appear at the top right. During minigames the screen shows the minigame's own interface, with a Done button. The camera is fixed. 
### Control System
How does the game player control the game?   What are the specific commands?
>The mouse is used to click cards, buttons and targets, and click and drag to draw in the Trace minigame. Keyboard is used to type in typing minigames. The mouse is required, so the game is not designed for touch or controllers.
### Audio, Music, Sound Effects
>The audio is the apology video's own sound, the Deaf effect's white noise and song, and interface sounds.

### Help System
For the following, there are no NPCs and therefore no answers:
>## Artificial Intelligence
>### Opponent and Enemy AI
>### Non-combat and Friendly Characters
>### Support AI

## Technical

### Target Hardware
>PC users with a mouse and keyboard.

### Development Hardware and Software (including game engine)
>Game engine uses Unity 6, Software includes Input System, 2D renderer, uGUI, TextMeshPro. Code is written in Csharp

### Network requirements
Online play needs an internet connection. The game uses Unity Multiplayer Services sessions with Relay over secure WebSockets, which works in browsers, and Netcode for GameObjects for messaging. The lobby leader is the host, who runs the real match, and the other player holds a copy of the match state.

## Game Art
Key assets, how they are being developed.  Intended style.
The intended style of the game art is to match the studio name SDSSTudio. (Stupid Dumb Silly Shit Tudio) The gameplay stays silly and fast, so the art looks almost rushed and last minutes (partially because a lot of it is)

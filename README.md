# Crossdock: Break Room Games

Five games to play together, in one free app. No ads and no in-app purchases, ever, and no account. Play in a phone browser, on a computer, or on a TV with just the remote. In English, French and Russian.

**Play in your browser:** https://markfourman.github.io/crossdock-arcade/

| Game | What it is |
|---|---|
| **Crossdock** | A crossword tile game for two to four players, by room code, on one screen, or against the computer |
| **Loading Dock** | A truck race for two to four players. You play cards instead of rolling dice: bump a rival, trade places or stop them at a red light. Room codes, pass and play, or three computer levels, with a one-minute lesson |
| **4-in-a-Row** | Drop discs and line up four. Room codes, pass and play, or three computer levels. Best of 3 or 5, tournaments for 3 to 6 players, and a power-up game with a water balloon splash, an anvil and a board flip |
| **Mancala** | Drop stones around the board and fill your store. Room codes, pass and play, or three computer levels, with a one-minute lesson for new players |
| **Chain Pop** | 400 bubble-popping puzzles in 20 themed packs, some with crates to break open. A hard mode with only 1, 2 or 3 winning orders, a new daily puzzle and 24 picture sheets. One good tap sets off a chain reaction. Race a friend on the same sheet, or share one and take turns |

Waiting for a friend's turn? Play Chain Pop or 4-in-a-Row. A banner tells you the moment it is your turn again, and everything is saved when you switch. The banner only shows inside the game, and Settings can turn it off.

## Play a friend in 3 steps

1. Open any game and tap **Start a room** (in Chain Pop, tap **Play a friend** first). Give your friend the 5-letter code.
2. Your friend taps **Join a room** and types the code and their name.
3. The game starts. Take turns right away or days apart.

## What it does

- A dictionary of about 171,900 words built in, with search and short meanings
- English, French and Russian menus, rules and messages, picked from the device or in Settings (Crossdock itself uses English words)
- 3D board, dark mode, bigger text and picture rules
- Timers, hints, move review, rematch and stats
- Chain Pop sheets made by a small solver, so every one can be cleared within its limit. For hard mode, a second program tried every order of taps to confirm how many win
- A daily puzzle with no server: each device builds the same sheet from the date, and keeps only a sheet it has already solved
- Calm background music, off by default (one tune is made in code)
- Leaderboards that you join only if you want to, with a daily one for the puzzle of the day
- Rematches that start only when every player agrees
- Six quick reactions to send in a room, one every few seconds at most
- Opens without internet for solo and pass-and-play games

"Cross-docking" means moving goods from the receiving dock to the shipping dock with little or no storage. Look for the other nods: tiles are "in stock", the move list is a "manifest", and Chain Pop packs run from the Loading Bay to the Grand Depot.

## Friendly chat

Rude words are starred out by default. You can hide a message, mute, report or block a player, or turn chat off in Settings. Muting or turning chat off hides reactions too.

## How online play works

Each device keeps the full list of moves and rebuilds the same board from it, so there are no game rules running on a server. The newest copy is saved in a Google Firebase Realtime Database (free plan).

- `online.json` holds the database address and the public web key. While it is empty, friends take turns by sending each other a message instead.
- `firebase-rules.json` holds the security rules. Each device signs in anonymously and can change only its own data.
- `check.html` tests the setup and explains anything that is missing.
- Room data is encrypted with a key made from the room code. A 5-letter code is light protection, so keep private things out of the chat.

Questions or feedback: markfourman@proton.me

## More of my projects

- [All my apps on one page](https://markfourman.github.io/crossdock-arcade/apps/)
- [Design Modularity Slider](https://markfourman.github.io/design-modularity-slider/)
- [Cargo Voyage](https://markfourman.github.io/cargo-voyage/)
- [Canada's Free Trade Map](https://markfourman.github.io/canada-fta-map/)

## Credits

- Word list: ENABLE (public domain), extended with SCOWL. SCOWL is copyright 2000-2016 by Kevin Atkinson; its full notice is inside `index.html`.
- Word meanings: WordNet 3.1, copyright 2011 by Princeton University (licence text inside `index.html`), plus short meanings written for this game.
- Fonts: Barlow by Jeremy Tribby and Sofia Sans by Lettersoup (Russian letters, changed so the Russian shapes are the default), SIL Open Font License 1.1.
- Illustrations made with Google Gemini, then cut out and edited for the game.
- Built by Mark Fourmanovskis with Claude.

Crossdock: Break Room Games is an independent project.

# Crossdock Arcade

Three quick games in one free app, with no ads and no account. Play in a phone browser, on a computer, or on a TV with just the remote.

**Play in your browser:** https://markfourman.github.io/crossdock-arcade/

| Game | What it is |
|---|---|
| **Crossdock** | A crossword tile game for two to four players, by room code, on one screen, or against the computer |
| **4-in-a-Row** | Drop discs and line up four. Room codes, pass and play, or three computer levels |
| **Chain Pop** | 200 bubble wrap puzzles. One good tap sets off a chain reaction |

Waiting for a friend's turn? Play Chain Pop or 4-in-a-Row. A banner tells you the moment it is your turn again, and everything is saved when you switch.

## Play a friend in 3 steps

1. Open Crossdock or 4-in-a-Row, tap **Start a room**, and send your friend the link or the 5-letter code.
2. Your friend taps **Got a room code? Join here** and types the code and their name.
3. The game starts. Take turns right away or days apart.

## What it does

- A dictionary of about 171,900 words built in, with search and short meanings
- 3D board, dark mode, bigger text and picture rules
- Timers, hints, move review, rematch and stats
- Chain Pop levels made by a small solver, so every level can be cleared within its limit
- Leaderboards that you join only if you want to
- Opens without internet for solo and pass-and-play games

"Cross-docking" means moving goods from the receiving dock to the shipping dock with little or no storage. Look for the other nods: tiles are "in stock", the move list is a "manifest", and Chain Pop is played on bubble wrap.

## Friendly chat

Rude words are starred out by default. You can hide a message, mute, report or block a player, or turn chat off in Settings.

## How online play works

Each device keeps the full list of moves and rebuilds the same board from it, so there are no game rules running on a server. The newest copy is saved in a Google Firebase Realtime Database (free plan).

- `online.json` holds the database address and the public web key. While it is empty, friends take turns by sending each other a link instead.
- `firebase-rules.json` holds the security rules. Each device signs in anonymously and can change only its own data.
- `check.html` tests the setup and explains anything that is missing.
- Room data is encrypted with a key made from the room code. A 5-letter code is light protection, so keep private things out of the chat.

Questions or feedback: markfourman@proton.me

## More of my projects

- [Design Modularity Slider](https://markfourman.github.io/design-modularity-slider/)
- [Cargo Voyage](https://markfourman.github.io/cargo-voyage/)
- [Canada's Free Trade Map](https://markfourman.github.io/canada-fta-map/)

## Credits

- Word list: ENABLE (public domain), extended with SCOWL. SCOWL is copyright 2000-2016 by Kevin Atkinson; its full notice is inside `index.html`.
- Word meanings: WordNet 3.1, copyright 2011 by Princeton University (licence text inside `index.html`), plus short meanings written for this game.
- Font: Barlow by Jeremy Tribby, SIL Open Font License 1.1.
- Built by Mark Fourmanovskis with Claude.

Crossdock Arcade is an independent project with its own names, art and code.

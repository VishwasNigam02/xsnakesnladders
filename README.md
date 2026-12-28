# Snake & Ladders

A two-player Snake and Ladders board game for one screen, built with React.

**Live demo:** https://xsnakesnladders-kappa.vercel.app

## Features

- Players take turns to roll the dice, and both start on square 1.
- A ladder takes a player up and a snake takes them down. Every one is marked on the board, such as "L→14" on square 4.
- A player needs an exact roll to reach square 100. A roll that goes too far doesn't move them.
- The dice is disabled once somebody wins, and Reset starts a new game.
- Works on phones, tablets and desktops, and with a keyboard or screen reader.

## Built with

- React 18 (function component and `useState`)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xsnakesnladders.git
cd xsnakesnladders
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` keeps three things in state: both positions, whose turn it is and the last dice roll.
- `LADDERS` and `SNAKES` map the square a player lands on to the square they end up on.
- `getNextPosition` holds the movement rules, including the exact roll to win.
- The winner is worked out from the positions, so the two can never disagree.
- `src/App.css` holds the styles.

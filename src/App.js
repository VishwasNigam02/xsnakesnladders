import { useState } from "react";
import "./App.css";

const START = 1;
const GOAL = 100;
const PLAYERS = ["P1", "P2"];

// Each square on the left leads to the square on the right
const LADDERS = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 63: 81, 71: 91 };
const SNAKES = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

// All squares from the top left to the bottom right.
// The path changes direction in every row, so every second row is reversed.
const SQUARES = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].flatMap((row) => {
  const squares = Array.from({ length: 10 }, (_, i) => row * 10 + i + 1);
  return row % 2 === 1 ? squares.reverse() : squares;
});

const rollDice = () => Math.floor(Math.random() * 6) + 1;

const getNextPosition = (position, roll) => {
  const target = position + roll;
  // Winning takes an exact roll, so a move past the goal doesn't count
  if (target > GOAL) return position;
  return LADDERS[target] || SNAKES[target] || target;
};

function App() {
  const [positions, setPositions] = useState([START, START]);
  const [turn, setTurn] = useState(0);
  const [dice, setDice] = useState(null);

  // The index of the player on the last square, or -1 during the game
  const winner = positions.indexOf(GOAL);
  const isGameOver = winner !== -1;

  const handleRoll = () => {
    const roll = rollDice();
    const nextPosition = getNextPosition(positions[turn], roll);

    setDice(roll);
    setPositions(positions.map((p, i) => (i === turn ? nextPosition : p)));
    if (nextPosition !== GOAL) setTurn(1 - turn);
  };

  const handleReset = () => {
    setPositions([START, START]);
    setTurn(0);
    setDice(null);
  };

  let buttonText = "Roll Dice";
  if (dice) buttonText = `Roll Dice (${dice})`;
  if (isGameOver) buttonText = "Roll Dice (0)";

  // The turn stays with the winner, but otherwise it has already moved on
  const lastPlayer = isGameOver ? winner : 1 - turn;

  return (
    <main className="card">
      <h1>Snake & Ladders</h1>
      <div className="info">
        {isGameOver ? (
          <p>
            <span aria-hidden="true">🏆</span>{" "}
            <strong className="win">{`Player ${winner + 1} wins!`}</strong>
            <span className="lose">
              <span aria-hidden="true">💔</span> {`Player ${2 - winner} loses`}
            </span>
          </p>
        ) : (
          <p>
            Turn:{" "}
            <span className={`turn player-${turn + 1}`}>{PLAYERS[turn]}</span>
          </p>
        )}
        <p className="legend">
          {PLAYERS.map((name, i) => (
            <span key={name}>
              <span className={`dot player-${i + 1}`} /> {name}
            </span>
          ))}
        </p>
      </div>
      <div className="board">
        {SQUARES.map((square) => (
          <div key={square} className="square">
            <span className="number">{square}</span>
            {LADDERS[square] && (
              <span className="jump ladder">{`L→${LADDERS[square]}`}</span>
            )}
            {SNAKES[square] && (
              <span className="jump snake">{`S→${SNAKES[square]}`}</span>
            )}
            <div className="tokens">
              {PLAYERS.map(
                (name, i) =>
                  positions[i] === square && (
                    <span key={name} className={`token player-${i + 1}`}>
                      {name}
                    </span>
                  )
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="actions">
        <button
          type="button"
          className="roll-button"
          disabled={isGameOver}
          onClick={handleRoll}
        >
          <span aria-hidden="true">🎲</span> {buttonText}
        </button>
        <button type="button" className="reset-button" onClick={handleReset}>
          Reset
        </button>
      </div>
      <p className="rule">
        Exact 100 is required to win. Land on a <strong>ladder</strong> to climb
        up, a <strong>snake</strong> to slide down.
      </p>
      {/* Tells screen reader users what each roll did */}
      <p className="visually-hidden" role="status">
        {dice &&
          `Player ${lastPlayer + 1} rolled ${dice} and is on square ${
            positions[lastPlayer]
          }.${isGameOver ? ` Player ${winner + 1} wins!` : ""}`}
      </p>
    </main>
  );
}

export default App;

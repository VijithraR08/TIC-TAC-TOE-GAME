// script.js

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const newGameBtn = document.getElementById('newGame');

const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDEl = document.getElementById('scoreD');

let board = Array(9).fill(null); // 'X' | 'O' | null
let current = 'X';
let gameOver = false;

let score = { X: 0, O: 0, D: 0 };

const wins = [
  [0,1,2], [3,4,5], [6,7,8],  // rows
  [0,3,6], [1,4,7], [2,5,8],  // cols
  [0,4,8], [2,4,6]            // diagonals
];

function render() {
  [...boardEl.children].forEach((cell, i) => {
    cell.textContent = board[i] ?? '';
    cell.classList.remove('x', 'o', 'win');
    if (board[i] === 'X') cell.classList.add('x');
    if (board[i] === 'O') cell.classList.add('o');
  });
}

function setStatus(text) {
  statusEl.textContent = text;
}

function checkWinner() {
  for (const [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      highlightWin([a, b, c]);
      return board[a]; // 'X' or 'O'
    }
  }
  if (board.every(v => v)) return 'D'; // draw
  return null; // no result yet
}

function highlightWin(indices) {
  indices.forEach(i => boardEl.children[i].classList.add('win'));
}

function handleCellClick(e) {
  const cell = e.target;
  if (!cell.classList.contains('cell')) return;

  const i = Number(cell.dataset.index);
  if (board[i] || gameOver) return;

  board[i] = current;
  render();

  const result = checkWinner();
  if (result) {
    gameOver = true;
    if (result === 'D') {
      score.D++;
      setStatus("It's a draw. Reset to play again.");
    } else {
      score[result]++;
      setStatus(`Player ${result} wins!`);
    }
    updateScore();
    return;
  }

  current = current === 'X' ? 'O' : 'X';
  setStatus(`Player ${current}'s turn`);
}

function updateScore() {
  scoreXEl.textContent = score.X;
  scoreOEl.textContent = score.O;
  scoreDEl.textContent = score.D;
}

function resetBoard() {
  board = Array(9).fill(null);
  gameOver = false;
  current = 'X';
  render();
  setStatus(`Player ${current}'s turn`);
}

function newGame() {
  resetBoard();
  score = { X: 0, O: 0, D: 0 };
  updateScore();
}

boardEl.addEventListener('click', handleCellClick);
resetBtn.addEventListener('click', resetBoard);
newGameBtn.addEventListener('click', newGame);

// Initial render
render();
setStatus(`Player ${current}'s turn`);
updateScore();
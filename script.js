/* =============================================
   TIC-TAC-TOE — Game Logic
   ============================================= */

// ─── State ─────────────────────────────────────────────────
const state = {
  mode: null,           // 'pvp' | 'ai'
  board: Array(9).fill(null),
  currentPlayer: 'X',
  scores: { X: 0, O: 0, draws: 0 },
  gameOver: false,
  aiThinking: false,
};

const WIN_COMBOS = [
  [0,1,2], [3,4,5], [6,7,8],   // rows
  [0,3,6], [1,4,7], [2,5,8],   // cols
  [0,4,8], [2,4,6],             // diagonals
];

// ─── DOM References ────────────────────────────────────────
const modeScreen     = document.getElementById('mode-screen');
const gameScreen     = document.getElementById('game-screen');
const resultOverlay  = document.getElementById('result-overlay');
const boardEl        = document.getElementById('board');
const cells          = document.querySelectorAll('.cell');
const statusText     = document.getElementById('status-text');
const statusIndicator = document.getElementById('status-indicator');
const scoreX         = document.getElementById('val-x');
const scoreO         = document.getElementById('val-o');
const scoreDraws     = document.getElementById('val-draws');
const nameX          = document.getElementById('name-x');
const nameO          = document.getElementById('name-o');
const scoreItemX     = document.getElementById('score-x');
const scoreItemO     = document.getElementById('score-o');
const resultEmoji    = document.getElementById('result-emoji');
const resultTitle    = document.getElementById('result-title');
const resultSub      = document.getElementById('result-sub');

// ─── Event Listeners ───────────────────────────────────────
document.getElementById('btn-pvp').addEventListener('click', () => startGame('pvp'));
document.getElementById('btn-ai').addEventListener('click',  () => startGame('ai'));
document.getElementById('btn-restart').addEventListener('click', restartRound);
document.getElementById('btn-menu').addEventListener('click', showMenu);
document.getElementById('btn-play-again').addEventListener('click', () => { hideOverlay(); restartRound(); });
document.getElementById('btn-back-menu').addEventListener('click', () => { hideOverlay(); showMenu(); });

cells.forEach(cell => {
  cell.addEventListener('click', () => handleCellClick(parseInt(cell.dataset.index)));
});

// ─── Game Flow ─────────────────────────────────────────────
function startGame(mode) {
  state.mode = mode;
  state.scores = { X: 0, O: 0, draws: 0 };

  if (mode === 'ai') {
    nameX.textContent = 'You (X)';
    nameO.textContent = 'AI (O)';
  } else {
    nameX.textContent = 'Player X';
    nameO.textContent = 'Player O';
  }

  modeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  resetBoard();
}

function resetBoard() {
  state.board = Array(9).fill(null);
  state.currentPlayer = 'X';
  state.gameOver = false;
  state.aiThinking = false;

  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
    cell.disabled = false;
  });

  updateScoreboard();
  updateStatus();
  highlightActivePlayer();
}

function restartRound() {
  resetBoard();
}

function showMenu() {
  gameScreen.classList.add('hidden');
  modeScreen.classList.remove('hidden');
}

// ─── Cell Click ────────────────────────────────────────────
function handleCellClick(index) {
  if (state.gameOver || state.board[index] || state.aiThinking) return;

  placeMarker(index, state.currentPlayer);

  const result = checkResult();
  if (result) return;

  // AI Turn
  if (state.mode === 'ai' && state.currentPlayer === 'O') {
    triggerAI();
  }
}

function placeMarker(index, player) {
  state.board[index] = player;
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
  cell.disabled = true;
}

// ─── Result Check ─────────────────────────────────────────
function checkResult() {
  const winner = getWinner();

  if (winner) {
    state.gameOver = true;
    state.scores[winner]++;
    highlightWinners(winner.combo);
    updateScoreboard();

    const isAIWin = state.mode === 'ai' && winner.player === 'O';
    const isHumanWin = state.mode === 'ai' && winner.player === 'X';

    setTimeout(() => {
      showResult(
        winner.player === 'X' ? '🎉' : (isAIWin ? '🤖' : '🎊'),
        isAIWin ? 'AI Wins!' : isHumanWin ? 'You Win!' : `Player ${winner.player} Wins!`,
        isAIWin ? 'Better luck next time!' : 'Brilliant move! Well played!'
      );
    }, 700);

    return true;
  }

  if (state.board.every(Boolean)) {
    state.gameOver = true;
    state.scores.draws++;
    updateScoreboard();

    setTimeout(() => {
      showResult('🤝', "It's a Draw!", 'Evenly matched. Try again!');
    }, 500);

    return true;
  }

  // Switch player
  state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
  highlightActivePlayer();
  return false;
}

function getWinner() {
  for (const combo of WIN_COMBOS) {
    const [a, b, c] = combo;
    if (state.board[a] && state.board[a] === state.board[b] && state.board[a] === state.board[c]) {
      return { player: state.board[a], combo };
    }
  }
  return null;
}

function highlightWinners(combo) {
  combo.forEach(i => cells[i].classList.add('winner'));
  statusIndicator.className = 'status-indicator win';
  statusText.textContent = '✨ We have a winner!';
}

// ─── AI (Minimax) ──────────────────────────────────────────
function triggerAI() {
  state.aiThinking = true;
  cells.forEach(c => c.disabled = true);
  updateStatus(true);

  setTimeout(() => {
    const best = minimax(state.board.slice(), 'O');
    placeMarker(best.index, 'O');
    state.aiThinking = false;

    // Re-enable all empty cells so the human can click again
    cells.forEach((cell, i) => {
      if (!state.board[i]) cell.disabled = false;
    });

    checkResult();
  }, 450);
}

function minimax(board, player) {
  const humanPlayer = 'X', aiPlayer = 'O';

  const winner = minimaxWinner(board);
  if (winner === aiPlayer) return { score: 10 };
  if (winner === humanPlayer) return { score: -10 };
  if (board.every(Boolean)) return { score: 0 };

  const moves = [];
  board.forEach((cell, i) => {
    if (!cell) {
      board[i] = player;
      const result = minimax(board, player === aiPlayer ? humanPlayer : aiPlayer);
      moves.push({ index: i, score: result.score });
      board[i] = null;
    }
  });

  return player === aiPlayer
    ? moves.reduce((best, m) => m.score > best.score ? m : best, { score: -Infinity })
    : moves.reduce((best, m) => m.score < best.score ? m : best, { score: Infinity });
}

function minimaxWinner(board) {
  for (const [a, b, c] of WIN_COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

// ─── UI Helpers ────────────────────────────────────────────
function updateStatus(aiThinking = false) {
  if (aiThinking) {
    statusIndicator.className = 'status-indicator o';
    statusText.textContent = '🤖 AI is thinking...';
    return;
  }

  const isX = state.currentPlayer === 'X';
  statusIndicator.className = `status-indicator ${isX ? '' : 'o'}`;

  if (state.mode === 'ai') {
    statusText.textContent = isX ? 'Your turn (X)' : 'AI\'s turn (O)';
  } else {
    statusText.textContent = `Player ${state.currentPlayer}'s turn`;
  }
}

function highlightActivePlayer() {
  scoreItemX.classList.toggle('active', state.currentPlayer === 'X');
  scoreItemO.classList.toggle('active', state.currentPlayer === 'O');
}

function updateScoreboard() {
  scoreX.textContent = state.scores.X;
  scoreO.textContent = state.scores.O;
  scoreDraws.textContent = state.scores.draws;
}

function showResult(emoji, title, sub) {
  resultEmoji.textContent = emoji;
  resultTitle.textContent = title;
  resultSub.textContent = sub;
  resultOverlay.classList.remove('hidden');
}

function hideOverlay() {
  resultOverlay.classList.add('hidden');
}

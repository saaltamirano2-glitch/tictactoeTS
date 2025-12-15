const boardElement = document.getElementById("board");
const turnLabel = document.getElementById("turnLabel");
const playerXInput = document.getElementById("playerX");
const playerOInput = document.getElementById("playerO");
const startBtn = document.getElementById("startBtn");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let playerXName = "";
let playerOName = "";
let cells = [];
const winnerBox = document.getElementById('winnerBox');
const winnerMessage = document.getElementById('winnerMessage');
const closeWinner = document.getElementById('closeWinner');
const restartWinner = document.getElementById('restartWinner');

function createBoard() {
    boardElement.innerHTML = "";
    cells = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.index = i.toString();
        cell.addEventListener("click", () => play(i));
        cells.push(cell);
        boardElement.appendChild(cell);
    }
}

function startGame() {
    playerXName = playerXInput.value || "Jugador X";
    playerOName = playerOInput.value || "Jugador O";
    currentPlayer = "X";
    board = ["", "", "", "", "", "", "", "", ""];
    createBoard();
    updateTurnLabel();
}

function updateTurnLabel() {
    turnLabel.textContent = `Turno: ${currentPlayer === "X" ? playerXName : playerOName}`;
}

function play(index) {
    if (board[index] !== "") return;

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    // apply color class for X or O
    cells[index].classList.remove('x');
    cells[index].classList.remove('o');
    cells[index].classList.add(currentPlayer === 'X' ? 'x' : 'o');

    if (checkWin()) {
        // show winner box instead of alert
        const name = currentPlayer === "X" ? playerXName : playerOName;
        showWinner(currentPlayer, name);
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurnLabel();
}

function showWinner(mark, name) {
    if (!winnerBox || !winnerMessage) {
        alert(`¡Ganó ${name || mark}!`);
        startGame();
        return;
    }
    winnerMessage.innerHTML = `¡Ganó <span class="winner-${mark.toLowerCase()}">${name || mark}</span>!`;
    winnerBox.classList.add('visible');
    winnerBox.setAttribute('aria-hidden', 'false');
}

function hideWinner() {
    if (!winnerBox) return;
    winnerBox.classList.remove('visible');
    winnerBox.setAttribute('aria-hidden', 'true');
}

if (closeWinner) closeWinner.addEventListener('click', hideWinner);
if (restartWinner) restartWinner.addEventListener('click', () => { hideWinner(); startGame(); });

function checkWin() {
    const wins = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];
    return wins.some(([a,b,c]) => board[a] !== "" && board[a] === board[b] && board[b] === board[c]);
}

startBtn.addEventListener("click", startGame);
// Ensure winner box is hidden when starting
startBtn.addEventListener('click', hideWinner);

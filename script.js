const cells = document.querySelectorAll('.cell');


let xScore = 0;
let oScore = 0;
let drawScore = 0;


const winPatterns = [
[0,1,2], [3,4,5], [6,7,8],
[0,3,6], [1,4,7], [2,5,8],
[0,4,8], [2,4,6]
];


cells.forEach((cell, index) => {
cell.addEventListener('click', () => handleClick(index));
});


function handleClick(index) {
if (board[index] !== '' || !gameActive) return;


board[index] = currentPlayer;
cells[index].textContent = currentPlayer;


if (checkWin()) {
gameActive = false;
if (currentPlayer === 'X') xScore++;
else oScore++;
updateScore();
setTimeout(() => alert(currentPlayer + ' Wins!'), 100);
return;
}


if (!board.includes('')) {
drawScore++;
updateScore();
setTimeout(() => alert('Draw!'), 100);
gameActive = false;
return;
}


currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
turnText.textContent = 'Turn: ' + currentPlayer;
}


function checkWin() {
return winPatterns.some(pattern => {
return pattern.every(index => board[index] === currentPlayer);
});
}


function updateScore() {
document.getElementById('xScore').textContent = xScore;
document.getElementById('oScore').textContent = oScore;
document.getElementById('drawScore').textContent = drawScore;
}


restartBtn.addEventListener('click', () => {
board = ['', '', '', '', '', '', '', '', ''];
cells.forEach(cell => cell.textContent = '');
currentPlayer = 'X';
gameActive = true;
turnText.textContent = 'Turn: X';
});


toggleScoreBtn.addEventListener('click', () => {
scoreBoard.classList.toggle('hidden');
});
const board = document.querySelector(".game_board");
const blockWidth = 50;
const blockHeight = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];

const snake = [
  { x: 1, y: 3 },
  { x: 1, y: 4 },
  { x: 1, y: 5 },
]; // initial snake with 3 segments

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    block.innerText = `${row}-${col}`;
    blocks[` ${row}-${col} `] = block;
  }
}

function renderSnake() {
  snake.forEach((segment) => {
    blocks[` ${segment.x}-${segment.y} `].classList.add("snake");
  });
}

renderSnake();

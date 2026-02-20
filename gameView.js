export class GameView {
  constructor() {
    this.scoreEl = document.getElementById("score");
    this.timeEl = document.getElementById("time-left");
    this.boardEl = document.getElementById("board");
    this.cells = Array.from(this.boardEl.querySelectorAll(".cell"));
  }

  updateScore(score) {
    this.scoreEl.textContent = String(score);
  }

  updateTime(timeLeft) {
    this.timeEl.textContent = String(timeLeft);
  }

  render(board) {
    // board[i].hasMole -> update corresponding .cell
    for (const cellState of board) {
      const cellEl = this.cells[cellState.id];
      if (!cellEl) continue;

      // show snake image, if hasMole, cover it
      if (cellState.hasSnake) {
        cellEl.innerHTML = `<img src="./src/snake.jpeg" alt="snake" />`;
        continue;
      }

      if (cellState.hasMole) {
        // show mole image
        cellEl.innerHTML = `<img src="./src/mole.jpeg" alt="mole" />`;
        // cellEl.dataset.mole = "1";
      } else {
        cellEl.innerHTML = "";
        // delete cellEl.dataset.mole;
      }
    }
  }

  bindCellClick(handler) {
    // event delegation: click on board
    this.boardEl.addEventListener("click", (e) => {
      const cell = e.target.closest(".cell");
      if (!cell) return;

      const idx = this.cells.indexOf(cell);
      if (idx === -1) return;

      handler(idx);
    });
  }

  bindStartClick(handler) {
    document.getElementById("start-btn").addEventListener("click", handler);
  }
}

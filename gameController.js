export class GameController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.view.updateScore(this.model.score);
    this.view.updateTime(this.model.timeLeft);
    this.view.render(this.model.board);

    this.view.bindStartClick(() => this.startGame());
    this.view.bindCellClick((cellId) => this.onCellClick(cellId));
  }

  startGame() {
    // stop any existing run, then reset
    this.model.stop();
    this.model.reset();
    this.model.running = true;

    // initial render
    this.view.updateScore(this.model.score);
    this.view.updateTime(this.model.timeLeft);
    this.view.render(this.model.board);

    // start countdown timer
    this.model.timerIntervalId = setInterval(() => {
      if (!this.model.running) return;

      this.model.timeLeft -= 1;
      this.view.updateTime(this.model.timeLeft);

      if (this.model.timeLeft <= 0) {
        this.endGame();
      }
    }, 1000);

    // spawn moles every second (max 3)
    this.model.moleIntervalId = setInterval(() => {
      if (!this.model.running) return;

      this.model.spawnMole(3);
      this.view.render(this.model.board);
    }, 1000);
  }

  onCellClick(cellId) {
    if (!this.model.running) return;

    const cell = this.model.board[cellId];
    if (!cell) return;

    if (cell.hasMole) {
      // score +1, remove mole
      this.model.score += 1;
      this.model.removeMole(cellId);

      this.view.updateScore(this.model.score);
      this.view.render(this.model.board);
    }
  }

  endGame() {
    this.model.stop();
    this.model.clearMoles();
    this.view.render(this.model.board);

    alert("Time is Over!");
  }
}

export class GameModel {
  constructor(size = 12) {
    this.size = size;
    this.reset();
  }

  reset() {
    this.score = 0;
    this.timeLeft = 30;
    this.running = false;

    // board state
    this.board = Array.from({ length: this.size }, (_, id) => ({
      id,
      hasMole: false,
    }));

    // intervals
    this.timerIntervalId = null;
    this.moleIntervalId = null;
  }

  stop() {
    this.running = false;

    if (this.timerIntervalId) clearInterval(this.timerIntervalId);
    if (this.moleIntervalId) clearInterval(this.moleIntervalId);

    this.timerIntervalId = null;
    this.moleIntervalId = null;
  }

  clearMoles() {
    for (const cell of this.board) cell.hasMole = false;
  }

  getMoleCount() {
    let cnt = 0;
    for (const cell of this.board) if (cell.hasMole) cnt++;
    return cnt;
  }

  // returns chosen id or null if cannot place
  spawnMole(maxMoles = 3) {
    if (this.getMoleCount() >= maxMoles) return null;

    // find empty cells
    const empties = this.board.filter(c => !c.hasMole);
    if (empties.length === 0) return null;

    const pick = empties[Math.floor(Math.random() * empties.length)];
    pick.hasMole = true;
    return pick.id;
  }

  removeMole(id) {
    if (id == null) return;
    const cell = this.board[id];
    if (cell) cell.hasMole = false;
  }
}

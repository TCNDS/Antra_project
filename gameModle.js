export class GameModel {
  constructor(size = 12) {
    this.size = size;
    this.reset();
  }

  reset() {
    this.score = 0;
    this.timeLeft = 30;
    this.running = false;

    // track mole auto-disappear timeouts: key = cellId, value = timeoutId
    this.moleTimeouts = new Map();

    this.board = Array.from({ length: this.size }, (_, id) => ({
      id,
      hasMole: false,
      hasSnake: false,
    }));

    // intervals
    this.timerIntervalId = null;
    this.moleIntervalId = null;
    this.snakeIntervalId = null; 
  }

  stop() {
    this.running = false;

    if (this.timerIntervalId) clearInterval(this.timerIntervalId);
    if (this.moleIntervalId) clearInterval(this.moleIntervalId);
    if (this.snakeIntervalId) clearInterval(this.snakeIntervalId);

    this.timerIntervalId = null;
    this.moleIntervalId = null;
    this.snakeIntervalId = null;

    // clear mole timeouts
    for (const timeoutId of this.moleTimeouts.values()) clearTimeout(timeoutId);
    this.moleTimeouts.clear();
  }

  clearMoles() {
    for (const cell of this.board) cell.hasMole = false;

    // also clear timeouts to avoid stale callbacks
    for (const timeoutId of this.moleTimeouts.values()) clearTimeout(timeoutId);
    this.moleTimeouts.clear();
  }

  clearSnakes() {
    for (const cell of this.board) cell.hasSnake = false;
  }

  setAllSnakes() {
    for (const cell of this.board) cell.hasSnake = true;
  }

  getMoleCount() {
    let cnt = 0;
    for (const cell of this.board) if (cell.hasMole) cnt++;
    return cnt;
  }

  // spawn a mole (max 3 on board), auto-remove after moleDuration ms
  spawnMole(maxMoles = 3, moleDuration = 2000) {
    if (this.getMoleCount() >= maxMoles) return null;

    // find empty cells
    const empties = this.board.filter(c => !c.hasMole);
    if (empties.length === 0) return null;

    const pick = empties[Math.floor(Math.random() * empties.length)];
    pick.hasMole = true;

    // if there was an old timeout (shouldn't happen for empty), clear it anyway
    const oldTimeout = this.moleTimeouts.get(pick.id);
    if (oldTimeout) clearTimeout(oldTimeout);

    const timeoutId = setTimeout(() => {
      if (!this.running) return;     
      this.removeMole(pick.id);
    }, moleDuration);

    this.moleTimeouts.set(pick.id, timeoutId);
    return pick.id;
  }

  removeMole(id) {
    if (id == null) return;
    const cell = this.board[id];
    if (!cell) return;

    cell.hasMole = false;

    // clear timeout tied to this mole
    const timeoutId = this.moleTimeouts.get(id);
    if (timeoutId) clearTimeout(timeoutId);
    this.moleTimeouts.delete(id);
  }

  // snake: only keep the latest snake (new one clears old one)
  spawnSnake() {
    this.clearSnakes();
    const id = Math.floor(Math.random() * this.size);
    this.board[id].hasSnake = true;
    return id;
  }
}

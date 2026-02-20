import { GameModel } from "./gameModle.js";
import { GameView } from "./gameView.js";
import { GameController } from "./gameController.js";

const model = new GameModel(12);
const view = new GameView();
new GameController(model, view);
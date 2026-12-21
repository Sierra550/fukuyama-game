import { STAGE_CONFIG } from "./data.js";
import { Enemy } from "./enemies.js";

export class StageManager {
  constructor() {
    this.index = 0;
  }

  get stage() {
    return STAGE_CONFIG[this.index];
  }

  createEnemies() {
    return this.stage.enemies.map(([type, x, y]) => new Enemy(type, x, y));
  }

  next() {
    this.index++;
  }

  get finished() {
    return this.index >= STAGE_CONFIG.length;
  }

  reset() {
    this.index = 0;
  }
}

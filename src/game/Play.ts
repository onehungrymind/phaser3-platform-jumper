import Phaser from 'phaser';

import { Level } from './Level';

// The Play scene is the game itself.
export class Play extends Phaser.Scene {
  level!: Level;

  constructor() {
    super('Play');
  }

  create() {
    this.level = new Level(this);
    this.level.loadLevel(this.cache.json.get('level:1'));
  }

  update() {
    // Nothing to update yet.
  }
}

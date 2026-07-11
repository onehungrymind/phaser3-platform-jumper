import Phaser from 'phaser';

import { Hero } from './Hero';
import { Level } from './Level';

// The Play scene is the game itself.
export class Play extends Phaser.Scene {
  level!: Level;
  hero!: Hero;

  constructor() {
    super('Play');
  }

  create() {
    this.level = new Level(this);
    this.level.loadLevel(this.cache.json.get('level:1'));
    this.hero = this.level.hero;
  }

  update() {
    this.hero.update();
  }
}

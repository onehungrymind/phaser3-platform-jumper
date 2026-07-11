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
    this.initPhysics();
  }

  update() {
    this.hero.update();
    this.level.spiders.forEach((spider) => spider.update());
  }

  initPhysics() {
    this.physics.add.collider(this.hero, this.level.platforms);
    this.physics.add.collider(this.level.spidersGroup, this.level.platforms);
    this.physics.add.collider(this.level.spidersGroup, this.level.enemyWalls);

    this.physics.add.overlap(
      this.hero,
      this.level.coins,
      this.collectCoin,
      undefined,
      this
    );
  }

  collectCoin(_hero: any, coin: any) {
    coin.destroy();
  }
}

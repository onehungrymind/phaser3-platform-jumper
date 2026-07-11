import Phaser from 'phaser';

import { Animations } from './Animations';
import { Hero } from './Hero';
import { Level } from './Level';

// The Play scene is the game itself.
export class Play extends Phaser.Scene {
  level!: Level;
  hero!: Hero;
  animations!: Animations;

  constructor() {
    super('Play');
  }

  create() {
    this.initAnimations();
    this.level = new Level(this);
    this.level.loadLevel(this.cache.json.get('level:1'));
    this.hero = this.level.hero;
    this.initPhysics();
  }

  initAnimations() {
    this.animations = new Animations(this);
  }

  getAnimations(key: string) {
    return this.animations.getAnimations(key);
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

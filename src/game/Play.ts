import Phaser from 'phaser';

import { Animations } from './Animations';
import { Hero } from './Hero';
import { Level } from './Level';

// The Play scene is the game itself.
export class Play extends Phaser.Scene {
  level!: Level;
  hero!: Hero;
  animations!: Animations;

  coinIcon: any;
  scoreText!: Phaser.GameObjects.BitmapText;
  score = 0;

  constructor() {
    super('Play');
  }

  create() {
    this.initAnimations();
    this.level = new Level(this);
    this.level.loadLevel(this.cache.json.get('level:1'));
    this.hero = this.level.hero;
    this.coinIcon = this.level.coinIcon;
    this.initPhysics();
    this.initScore();
  }

  initScore() {
    this.scoreText = this.add.bitmapText(
      this.coinIcon.x + this.coinIcon.width + 5,
      15,
      'font:numbers',
      `X${this.score}`
    );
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

    this.physics.add.overlap(
      this.hero,
      this.level.spidersGroup,
      this.doBattle,
      undefined,
      this
    );
  }

  collectCoin(_hero: any, coin: any) {
    coin.destroy();
    this.sound.play('sfx:coin');
    this.score += 1;
    this.scoreText.text = `X${this.score}`;
  }

  doBattle(hero: any, spider: any) {
    if (spider.body.touching.up && hero.body.touching.down) {
      this.sound.play('sfx:stomp');
      spider.die();
    } else {
      this.gameOver();
    }
  }

  gameOver() {
    this.hero.die();
    this.cameras.main.fade(1000);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.restart();
    });
  }
}

import Phaser from 'phaser';

import { Animations } from './Animations';
import { Hero } from './Hero';
import { Level } from './Level';

const LEVEL_COUNT = 2;

// The Play scene is the game itself.
export class Play extends Phaser.Scene {
  currentLevel = 1;
  level!: Level;
  hero!: Hero;
  animations!: Animations;

  coinIcon: any;
  keyIcon: any;
  key: any;
  door: any;
  scoreText!: Phaser.GameObjects.BitmapText;
  score = 0;
  hasKey = false;

  constructor() {
    super('Play');
  }

  create() {
    this.initAnimations();
    this.level = new Level(this);
    this.gotoLevel(this.currentLevel);
    this.hero = this.level.hero;
    this.coinIcon = this.level.coinIcon;
    this.keyIcon = this.level.keyIcon;
    this.key = this.level.key;
    this.door = this.level.door;
    this.initPhysics();
    this.initScore();

    this.initMusic();

    // Flash the screen white as each level (or retry) begins.
    this.cameras.main.flash();
  }

  initMusic() {
    // Start the music once and loop it. The sound manager outlives the scene,
    // so a restart or a new level must not start a second copy.
    if (!this.sound.get('bgm')) {
      this.sound.play('bgm', { loop: true, volume: 0.5 });
    }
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

    const frame = this.hasKey ? 1 : 0;
    this.keyIcon.setFrame(frame);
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

    this.physics.add.overlap(this.hero, this.key, this.collectKey, undefined, this);

    this.physics.add.overlap(
      this.hero,
      this.door,
      this.exitThroughDoor,
      (hero: any) => this.hasKey && hero.body.touching.down,
      this
    );
  }

  collectKey(_hero: any, key: any) {
    key.destroy();
    this.sound.play('sfx:key');
    this.hasKey = true;
  }

  exitThroughDoor() {
    this.sound.play('sfx:door');
    this.gotoNextLevel();
  }

  reset() {
    this.score = 0;
    this.hasKey = false;
  }

  gotoNextLevel() {
    this.reset();
    this.currentLevel =
      this.currentLevel < LEVEL_COUNT ? this.currentLevel + 1 : 1;

    // Restart the scene once the fade completes; create() re-reads currentLevel
    // and rebuilds a fresh Level. once() so the listener does not accumulate.
    this.cameras.main.fade(1000);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.restart();
    });
  }

  gotoLevel(level: number) {
    this.level.loadLevel(this.cache.json.get(`level:${level}`));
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
    this.reset();
    this.hero.die();
    this.cameras.main.fade(1000);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.restart();
    });
  }
}

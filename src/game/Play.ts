import Phaser from 'phaser';
import { Level } from './Level';
import { Hero } from './Hero';
import { Spider } from './Spider';
import { Animations } from './Animations';

const LEVEL_COUNT = 2;

export class Play extends Phaser.Scene {
  currentLevel = 1;
  level!: Level;
  hero!: Hero;
  key: any;
  door: any;
  keyIcon: any;
  coinIcon: any;
  spiders!: Spider[];

  groups!: { [key: string]: Phaser.Physics.Arcade.Group };

  scoreText!: Phaser.GameObjects.BitmapText;

  score = 0;
  hasKey = false;

  animations!: Animations;

  constructor() {
    super('Play');
  }

  create() {
    console.log('Play.create()');
    this.initAnimations();
    this.initLevel();
    this.initCamera();
    this.initPhysics();
    this.initScore();
  }

  update() {
    this.hero.update();
    this.spiders.forEach((spider) => spider.update());

    const frame = this.hasKey ? 1 : 0;
    this.keyIcon.setFrame(frame);
  }

  initAnimations() {
    this.animations = new Animations(this);
  }

  initLevel() {
    this.level = new Level(this);

    this.gotoLevel(this.currentLevel);

    const props = [
      'hero',
      'key',
      'keyIcon',
      'coinIcon',
      'door',
      'spiders',
      'groups',
    ];

    props.forEach((prop) => (this[prop] = this.level[prop]));
  }

  initCamera() {
    this.cameras.main.setBounds(0, 0, 960, 600);
    this.cameras.main.flash();
  }

  initPhysics() {
    this.physics.add.collider(this.hero, this.level.platforms);
    this.physics.add.collider(this.groups.spiders, this.level.platforms);
    this.physics.add.collider(this.groups.spiders, this.groups.enemyWalls);

    this.physics.add.overlap(
      this.hero,
      this.groups.coins,
      this.collectCoin,
      undefined,
      this
    );

    this.physics.add.overlap(
      this.hero,
      this.groups.spiders,
      this.doBattle,
      undefined,
      this
    );

    this.physics.add.overlap(
      this.hero,
      this.key,
      this.collectKey,
      undefined,
      this
    );

    this.physics.add.overlap(
      this.hero,
      this.door,
      this.exitThroughDoor,
      (hero: any) => this.hasKey && hero.body.touching.down,
      this
    );
  }

  initScore() {
    this.scoreText = this.add.bitmapText(
      this.coinIcon.x + this.coinIcon.width + 5,
      15,
      'font:numbers',
      `X${this.score}`
    );
  }

  getAnimations(key: string) {
    return this.animations.getAnimations(key);
  }

  doBattle(hero: any, spider: any) {
    if (spider.body.touching.up && hero.body.touching.down) {
      this.sound.play('sfx:stomp');
      spider.die();
    } else {
      this.gameOver();
    }
  }

  exitThroughDoor(_hero: any, _door: any) {
    this.sound.play('sfx:door');
    this.gotoNextLevel();
  }

  collectKey(_hero: any, key: any) {
    key.destroy();
    this.sound.play('sfx:key');
    this.hasKey = true;
  }

  collectCoin(_hero: any, coin: any) {
    coin.destroy();
    this.sound.play('sfx:coin');
    this.score += 1;
    this.scoreText.text = `X${this.score}`;
  }

  reset() {
    this.score = 0;
    this.hasKey = false;
  }

  gotoNextLevel() {
    this.reset();
    this.currentLevel =
      this.currentLevel < LEVEL_COUNT ? this.currentLevel + 1 : 1;

    // Restart the scene once the fade completes; create() re-reads
    // currentLevel and rebuilds a fresh Level for the new level.
    // Use once() so the listener does not accumulate across transitions.
    this.cameras.main.fade(1000);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.restart();
    });
  }

  gotoLevel(level: number) {
    this.level.loadLevel(this.cache.json.get(`level:${level}`));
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

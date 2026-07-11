import Phaser from 'phaser';

import { Hero } from './Hero';
import { Play } from './Play';
import { Spider } from './Spider';

// The Level builds the world from level data (JSON): the background, the
// platforms, the hero, coins, and enemies.
export class Level {
  hero!: Hero;
  platforms!: Phaser.Physics.Arcade.StaticGroup;
  coins!: Phaser.Physics.Arcade.Group;
  spiders: Spider[] = [];
  spidersGroup!: Phaser.Physics.Arcade.Group;
  enemyWalls!: Phaser.Physics.Arcade.Group;
  coinIcon: any;
  animations: any;

  constructor(private scene: Play) {
    this.animations = this.scene.getAnimations('elements');
    this.platforms = this.scene.physics.add.staticGroup();
    this.coins = this.scene.physics.add.group({ allowGravity: false });
    this.spidersGroup = this.scene.physics.add.group();
    this.enemyWalls = this.scene.physics.add.group({
      allowGravity: false,
      immovable: true,
    });
  }

  loadLevel(data: any) {
    this.spawnBG();
    this.spawnPlatforms(data.platforms);
    this.spawnEnemyWalls(data.platforms);
    this.spawnHero(data.hero);
    this.spawnCoins(data.coins);
    this.spawnSpiders(data.spiders);
    this.spawnHUD();
  }

  spawnHUD() {
    this.spawnCoinIcon();
    this.spawnScoreText();
  }

  spawnCoinIcon() {
    this.coinIcon = this.scene.add.image(0, 0, 'icon:coin');
    this.coinIcon.setOrigin(0, 0);
    this.coinIcon.setPosition(5, 10);
  }

  spawnScoreText() {
    const config = {
      image: 'font:numbers',
      width: 20,
      height: 26,
      chars: '0123456789X ',
      'offset.x': 0,
      'offset.y': 0,
      charsPerRow: 6,
      'spacing.x': 0,
      'spacing.y': 0,
      lineSpacing: 1,
    };

    this.scene.cache.bitmapFont.add(
      'font:numbers',
      Phaser.GameObjects.RetroFont.Parse(this.scene, config)
    );
  }

  spawnSpiders(spiders: any[]) {
    this.spiders = [];
    spiders.forEach((spider) => {
      const sprite = new Spider(this.scene, spider.x, spider.y);
      this.spiders.push(sprite);
      this.spidersGroup.add(sprite, true);
    });
  }

  spawnEnemyWalls(platforms: any[]) {
    platforms.forEach((platform) => {
      this.spawnEnemyWall(platform.x, platform.y, 'left');
      this.spawnEnemyWall(platform.x + platform.width, platform.y, 'right');
    });
  }

  spawnEnemyWall(x: number, y: number, side: string) {
    const wall = this.enemyWalls.create(x, y, 'invisible-wall');
    wall.setOrigin(side === 'left' ? 1 : 0, 1);
    wall.visible = false;
  }

  spawnCoins(coins: any[]) {
    coins.forEach((coin) => {
      const sprite = this.scene.add.sprite(coin.x, coin.y, 'coin');
      sprite.setOrigin(0.5, 0.5);
      sprite.anims.play(this.animations.rotate, true);
      this.coins.add(sprite, true);
    });
  }

  spawnHero(hero: any) {
    this.hero = new Hero(this.scene, hero.x, hero.y);
    this.scene.physics.add.existing(this.hero);
    this.scene.add.existing(this.hero);

    // Now that the hero has a physics body...
    this.hero.setBounce(0.3);
    this.hero.setCollideWorldBounds(true);
  }

  spawnBG() {
    const bg = this.scene.add.image(0, 0, 'background');
    bg.setOrigin(0, 0);
  }

  spawnPlatforms(platforms: any[]) {
    platforms.forEach((platform) => {
      const sprite = this.scene.add.sprite(
        platform.x,
        platform.y,
        platform.image
      );
      sprite.setOrigin(0, 0);
      this.platforms.add(sprite);
    });
  }
}

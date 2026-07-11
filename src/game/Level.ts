import Phaser from 'phaser';

import { Hero } from './Hero';
import { Play } from './Play';

// The Level builds the world from level data (JSON): the background, the
// platforms (now static physics bodies), and the hero.
export class Level {
  hero!: Hero;
  platforms!: Phaser.Physics.Arcade.StaticGroup;

  constructor(private scene: Play) {
    this.platforms = this.scene.physics.add.staticGroup();
  }

  loadLevel(data: any) {
    this.spawnBG();
    this.spawnPlatforms(data.platforms);
    this.spawnHero(data.hero);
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

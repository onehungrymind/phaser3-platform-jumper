import Phaser from 'phaser';

import { Play } from './Play';

// The Level builds the world from level data (JSON). Right now that means the
// background image and the platforms the player will stand on.
export class Level {
  constructor(private scene: Play) {}

  loadLevel(data: any) {
    this.spawnBG();
    this.spawnPlatforms(data.platforms);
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
    });
  }
}

import Phaser from 'phaser';

import { Play } from './Play';

// Our main character. For now it is just a sprite standing in the world;
// we give it movement and physics in the next steps.
export class Hero extends Phaser.GameObjects.Sprite {
  constructor(scene: Play, x: number, y: number) {
    super(scene, x, y, 'hero');
    this.setOrigin(0.5, 0.5);
  }
}

import Phaser from 'phaser';

import { Play } from './Play';

// Our main character. It reads the arrow keys and moves left/right.
// (Movement is position-based for now — we switch to physics velocity next step.)
export class Hero extends Phaser.GameObjects.Sprite {
  keys!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor(scene: Play, x: number, y: number) {
    super(scene, x, y, 'hero');
    this.setOrigin(0.5, 0.5);
    this.keys = scene.input.keyboard!.createCursorKeys();
  }

  update() {
    if (this.keys.left.isDown) {
      this.runLeft();
    } else if (this.keys.right.isDown) {
      this.runRight();
    }
  }

  runRight() {
    this.x += 4;
    this.flipX = false;
  }

  runLeft() {
    this.x -= 4;
    this.flipX = true;
  }
}

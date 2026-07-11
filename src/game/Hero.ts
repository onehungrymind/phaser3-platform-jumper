import Phaser from 'phaser';

import { Play } from './Play';

// Our main character — now a physics body, so gravity pulls it down and it can
// land on platforms. Movement is via velocity instead of moving x directly.
export class Hero extends Phaser.Physics.Arcade.Sprite {
  keys!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor(scene: Play, x: number, y: number) {
    super(scene, x, y, 'hero');
    this.setOrigin(0.5, 0.5);
    this.keys = scene.input.keyboard!.createCursorKeys();
  }

  update() {
    const body = this.body as Phaser.Physics.Arcade.Body;

    if (this.keys.up.isDown && body.touching.down) {
      this.jump();
    } else if (this.keys.left.isDown) {
      this.runLeft();
    } else if (this.keys.right.isDown) {
      this.runRight();
    } else {
      this.halt();
    }
  }

  runRight() {
    this.setVelocityX(200);
    this.flipX = false;
  }

  runLeft() {
    this.setVelocityX(-200);
    this.flipX = true;
  }

  halt() {
    this.setVelocityX(0);
  }

  jump() {
    this.setVelocityY(-600);
    this.scene.sound.play('sfx:jump');
  }
}

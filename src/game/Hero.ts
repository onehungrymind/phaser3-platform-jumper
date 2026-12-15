import Phaser from 'phaser';

import { Play } from './Play';

// Our main character — now a physics body, so gravity pulls it down and it can
// land on platforms. Movement is via velocity instead of moving x directly.
export class Hero extends Phaser.Physics.Arcade.Sprite {
  keys!: Phaser.Types.Input.Keyboard.CursorKeys;
  animations;
  dead = false;

  constructor(scene: Play, x: number, y: number) {
    super(scene, x, y, 'hero');
    this.animations = scene.getAnimations('hero');
    this.setOrigin(0.5, 0.5);
    this.keys = scene.input.keyboard!.createCursorKeys();
  }

  update() {
    if (this.dead) return; // Hero is dead... do nothing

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

    const animationName = this.getAnimationName();
    if (this.anims.getName() !== animationName) {
      this.anims.play(animationName);
    }
  }

  getAnimationName() {
    let name = this.animations.stop; // default animation
    const body = this.body as Phaser.Physics.Arcade.Body;

    if (body.velocity.y > 0) {
      name = this.animations.jump;
    } else if (body.velocity.y <= 0 && !body.touching.down) {
      name = this.animations.fall;
    } else if (body.velocity.x !== 0 && body.touching.down) {
      name = this.animations.run;
    }

    return name;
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

  die() {
    this.dead = true;
    this.anims.play('dyingHero', true);
    // Switch off physics so the dead hero cannot collect coins or
    // fight spiders while the camera fades out.
    this.disableBody();
  }
}

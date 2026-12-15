import Phaser from 'phaser';
import { Play } from './Play';

export class Hero extends Phaser.Physics.Arcade.Sprite {
  keys!: Phaser.Types.Input.Keyboard.CursorKeys;
  animations;
  dead = false;

  constructor(scene: Play, x, y) {
    super(scene, x, y, 'hero');
    this.animations = scene.getAnimations('hero');
    this.setOrigin(0.5, 0.5);
    this.initKeys(scene);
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

  die() {
    this.dead = true;
    this.anims.play('dyingHero', true);
    // Switch off physics so the dead hero cannot collect coins or
    // fight spiders while the camera fades out.
    this.disableBody();
  }

  runRight() {
    this.setVelocityX(160);
    this.flipX = false;
  }

  runLeft() {
    this.setVelocityX(-160);
    this.flipX = true;
  }

  halt() {
    this.setVelocityX(0);
  }

  jump() {
    this.setVelocityY(-330);
    this.scene.sound.play('sfx:jump');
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

  private initKeys(scene: Play) {
    this.keys = scene.input.keyboard!.createCursorKeys();
  }
}

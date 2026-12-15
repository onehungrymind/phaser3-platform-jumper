import Phaser from 'phaser';

import { Play } from './Play';

const SPIDER_SPEED = 100;

const enum Directions {
  left = 'left',
  right = 'right',
}

// An enemy that crawls back and forth, reversing when it hits a wall.
export class Spider extends Phaser.Physics.Arcade.Sprite {
  direction = Directions.right;
  dead = false;
  animations;

  constructor(scene: Play, x: number, y: number) {
    super(scene, x, y, 'spider');
    this.animations = scene.getAnimations('spider');
    this.setOrigin(0.5, 0.5);
  }

  update() {
    if (!this.dead) {
      this.live();
    }
  }

  die() {
    this.dead = true;
    this.disableBody();
    this.anims.play(this.animations.dying, true);
  }

  live() {
    const body = this.body as Phaser.Physics.Arcade.Body;
    if (body.touching.right || body.blocked.right) {
      this.direction = Directions.left;
    } else if (body.touching.left || body.blocked.left) {
      this.direction = Directions.right;
    }
    this.crawl(this.direction);
  }

  crawl(direction: Directions) {
    this.setVelocityX(direction === Directions.left ? -SPIDER_SPEED : SPIDER_SPEED);
    this.anims.play(this.animations.crawl, true);
  }
}

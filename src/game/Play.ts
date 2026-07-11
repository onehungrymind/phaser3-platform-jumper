import Phaser from 'phaser';

// The Play scene is the game itself. `create()` runs once when the scene starts;
// `update()` runs every frame — that pair is the game loop.
export class Play extends Phaser.Scene {
  constructor() {
    super('Play');
  }

  create() {
    console.log('Play.create()');
  }

  update() {
    // Runs ~60 times per second. Nothing to do yet.
  }
}

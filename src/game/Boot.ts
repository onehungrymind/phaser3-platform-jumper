import Phaser from 'phaser';

// The Boot scene is where we will load assets. For now it just hands off to Play.
export class Boot extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    // Assets get loaded here as we add features.
  }

  create() {
    this.scene.start('Play');
  }
}

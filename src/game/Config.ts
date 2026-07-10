import Phaser from 'phaser';
import { Boot } from './Boot';
import { Play } from './Play';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 960,
  height: 600,
  roundPixels: true,
  backgroundColor: 0x000000,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 300 },
      // debug: true,
    },
  },
  scene: [Boot, Play],
};

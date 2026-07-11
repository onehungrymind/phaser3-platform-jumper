import Phaser from 'phaser';

import { Boot } from './Boot';
import { Play } from './Play';

// The game configuration: renderer, canvas size, and (soon) physics.
export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO, // WebGL if available, else Canvas
  width: 960,
  height: 600,
  backgroundColor: 0x000000,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 1200 },
    },
  },
  scene: [Boot, Play],
};

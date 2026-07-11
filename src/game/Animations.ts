import Phaser from 'phaser';

// Central registry of every animation in the game. Each entity looks up its
// animation names here (e.g. getAnimations('hero').run).
export class Animations {
  map = {
    spider: {
      crawl: 'crawl',
    },
    hero: {
      stop: 'stop',
      run: 'run',
      jump: 'jump',
      fall: 'fall',
    },
    elements: {
      rotate: 'rotate',
    },
  };

  constructor(scene: Phaser.Scene) {
    this.initAnimations(scene);
  }

  getAnimations(key: string) {
    return this.map[key];
  }

  initAnimations(scene: Phaser.Scene) {
    scene.anims.create({
      key: 'crawl',
      frames: scene.anims.generateFrameNumbers('spider', {
        frames: [0, 1, 2],
      }),
      frameRate: 8,
      repeat: -1,
    });

    scene.anims.create({
      key: 'stop',
      frames: [{ key: 'hero', frame: 0 }],
    });

    scene.anims.create({
      key: 'run',
      frames: scene.anims.generateFrameNumbers('hero', { start: 1, end: 2 }),
      frameRate: 8,
      repeat: -1,
    });

    scene.anims.create({
      key: 'jump',
      frames: [{ key: 'hero', frame: 3 }],
    });

    scene.anims.create({
      key: 'fall',
      frames: [{ key: 'hero', frame: 4 }],
    });

    scene.anims.create({
      key: 'rotate',
      frames: scene.anims.generateFrameNumbers('coin', {
        frames: [0, 1, 2, 1],
      }),
      frameRate: 6,
      repeat: -1,
    });
  }
}

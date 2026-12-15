# Phaser Platform Jumper

This project is the companion project to the [Phaser Platform Jumper Workshop](https://idyllic-torrone-cf0e08.netlify.app/). 

![image](./public/screenshots/game.png)

## Getting Started

Follow the steps below to run the game.

```bash
git clone https://github.com/onehungrymind/phaser3-platform-jumper.git
cd phaser3-platform-jumper
npm install
npm start
```

Then open http://localhost:8000. Arrow keys to run and jump. Grab the key, then get to the door.

## The Workshop Steps

The workshop is split into 16 steps, one tag per step on the `v4-workshop` branch, from `step-00-start` to `step-15-finishing-touches`. Jump to any step and see what it adds...

```bash
git switch --detach step-07-jumping
git diff step-06-physics step-07-jumping
```

The original 2023 Phaser 3 version of the code is tagged `original-2023`.

## The Inspiration
This project is a 2D jumper game built in Phaser 4 that was heavily influenced by the excellent [HTML5 Games Workshop](https://mozdevs.github.io/html5-games-workshop/en/guides/platformer/start-here/) from [Mozilla](https://mozilla.org/).

With the release of Phaser 3, a significant number of breaking changes were introduced, necessitating a complete rewrite of the game. I am incredibly thankful for the original post, as it was the doorway to my love and appreciation for Phaser. The game has since moved to Phaser 4.

## The Art Assets

The graphic and audio assets of the game in this guide have been released in the public domain under a [CC0 license](https://creativecommons.org/share-your-work/public-domain/cc0/).

These assets are:

- The images have been created by [Kenney](http://kenney.nl/), and are part of his [_Platformer Art: Pixel Redux_ set](http://opengameart.org/content/platformer-art-pixel-redux) (they have been scaled up, and some of them have minor edits).
- The background music track, [_Happy Adventure_](http://opengameart.org/content/happy-adventure-loop), has been created by [Rick Hoppmann](http://www.tinyworlds.org/).
- The sound effects have been randomly generated with the [Bfxr](http://www.bfxr.net/) synth.
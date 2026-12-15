# v4 Workshop Segmentation Strategy

> ✅ **Built (2026-07-10).** The `v4-workshop` branch exists with all 16 tags
> `step-00-start` … `step-15-finishing-touches`, pushed to `origin`. Each step was
> typechecked at authoring and spot-checked from clean checkouts; `step-15` is
> byte-identical to `v4` (`git diff v4 v4-workshop` is empty). Forward
> reconstruction (approach A) was used; tag prefix chosen: `step-`.
>
> **Rebuilt (2026-12-14)** on Phaser 4.3.0 / Vite 8.4 / ESLint 10 / TypeScript 6.0.
> Every step got the same `package.json`, `package-lock.json` and `tsconfig.json`
> as `v4`; no source changed, and each step-to-step diff is identical to the July
> build. All 16 steps pass typecheck, lint and build. Tags were force-pushed, so
> an old clone needs `git fetch --tags --force`. The only expected difference
> between `v4` and `v4-workshop` is this docs file.
>
> **Fix baked in (2026-12-14):** `step-11-dying` onward now has `Hero.die()` call
> `disableBody()`, so a dead hero can no longer collect coins or stomp spiders
> during the death fade. Steps 00-10 are unchanged.
>
> **Line endings (2026-12-14):** `Config.ts`, `Hero.ts`, `Level.ts`, `Play.ts` were
> CRLF on `v4` and `step-15` only; now LF everywhere. Only `step-15` was rebuilt.
>
> **Step 15 rewritten (2026-12-14):** `v4`'s `src/` is now step-14's code plus only
> the finishing touches (roundPixels, camera flash, key bob, looping background
> music, level decorations), so `git diff step-14-switching-levels
> step-15-finishing-touches` is 48 added lines instead of ~380 lines of style churn.
> Music and decorations were restored from the original `15-finishing-touches`
> branch; `v4` had loaded the assets but never used them.
>
> **Jump tuning (2026-12-14):** gravity 300 -> 1200, jump 330 -> 600, run speed
> 160 -> 200, baked in from `step-06-physics` / `step-07-jumping` onward.

How to reproduce the 16-step workshop progression on the **Phaser 4** line using
**tags instead of branches**. Focus is `v4`; `v3-revival` is intentionally *not*
segmented (it will be retired once v4 replaces the old workshop).

## Why tags, not branches

The old workshop shipped 16 long-lived branches (`00-start` … `15-finishing-touches`).
That works but has friction: 16 divergent heads, no single readable history, and
"what changed in this step?" means comparing two branches. Moving to tags on one
linear branch fixes all three:

- **One linear history** — `git log v4-workshop` reads top-to-bottom as the syllabus.
- **Immutable checkpoints** — a tag can't drift the way a branch can.
- **Trivial step diffs** — `git diff step-06-physics step-07-jumping` is the slide.
- **Compare URLs for the site** —
  `/compare/step-06-physics...step-07-jumping` renders the exact teaching delta.

### Naming convention

Annotated tags, zero-padded, kebab step name, `step-` prefix so they sort together
and never collide with release tags (`v2.0-phaser4`):

```
step-00-start
step-01-initialize-phaser
...
step-15-finishing-touches
```

## Branch layout

- `v4` — the finished, verified Phaser 4 game (current HEAD). This is the reference
  implementation and the "answer key."
- `v4-workshop` — a NEW linear branch built from an empty scaffold, one commit per
  step, each commit tagged. Its final commit should be tree-identical to `v4`
  (`git diff v4 v4-workshop` == empty) — that equality is the correctness check.

Keeping them separate means the workshop history can be rebuilt/rebased freely
without disturbing the stable `v4` reference or its `v2.0-phaser4` tag.

## Build approach (recommended: forward reconstruction)

Three options considered:

- **(A) Forward reconstruction** — start empty at `step-00-start`, add each feature
  as its own commit + tag. Most faithful to the live-teaching flow, cleanest diffs.
  **Recommended.**
- **(B) Diff-port from v3 branches** — use the existing `00..15` branch diffs as the
  syllabus and re-implement each in Phaser 4 idioms. Best used *as the reference*
  for (A), not as a mechanical port (Phaser 4 API differs).
- **(C) Reverse decomposition** — peel features off finished `v4`. Error-prone
  (easy to leave a later step's code in an earlier one). Avoid.

Use (A), with (B) open in a second pane as the "what does this step introduce" guide.

## Step → code-delta map

Each step is one commit on `v4-workshop`, tagged. Files below are the *primary* touch
points in the current v4 codebase; use them to scope each step.

| Tag | Introduces | Primary files |
|-----|-----------|---------------|
| `step-00-start` | Empty scaffold: index.html, Vite, tsconfig, empty `main.ts` | root config |
| `step-01-initialize-phaser` | `new Phaser.Game(config)`, AUTO renderer, 960×600 canvas | `main.ts`, `Config.ts` |
| `step-02-game-loop` | First scene(s) with `create()`/`update()` lifecycle | `Boot.ts`, `Play.ts` |
| `step-03-creating-platforms` | Background + static platforms from level JSON | `Level.ts` (spawnBG/spawnPlatform), `data/level1.json` |
| `step-04-the-main-character` | Hero sprite class, spawn into scene | `Hero.ts`, `Level.spawnHero` |
| `step-05-keyboard-navigation` | Cursor keys, run left/right, halt, flipX | `Hero.ts` (initKeys, run*, halt) |
| `step-06-physics` | Arcade gravity, hero↔platform collider, world bounds | `Config.ts` (physics), `Play.initPhysics` |
| `step-07-jumping` | Jump on up + `touching.down`, jump sfx | `Hero.jump` |
| `step-08-collectable-coins` | Coins group, spawn, hero↔coin overlap (no score yet) | `Level.spawnCoins`, `Play.collectCoin` |
| `step-09-adding-enemies` | Spider class, enemy walls, colliders, crawl | `Spider.ts`, `Level.spawnSpiders/spawnEnemyWalls` |
| `step-10-animations` | Animation registry, frame anims for hero/spider/coin | `Animations.ts` |
| `step-11-dying` | Stomp vs. death (`doBattle`), `die()`, game over, dying anims | `Play.doBattle/gameOver`, `Hero.die`, `Spider.die` |
| `step-12-keeping-score` | RetroFont HUD, coin icon, score increment + sfx | `Level.spawnHUD/spawnScoreText`, `Play.initScore` |
| `step-13-win-condition` | Key + door, collect key, exit-through-door w/ key gate | `Level.spawnKey/spawnDoor`, `Play.collectKey/exitThroughDoor` |
| `step-14-switching-levels` | 2nd level, `gotoNextLevel`, camera-fade transition | `data/level2.json`, `Play.gotoNextLevel` |
| `step-15-finishing-touches` | BGM, key-bob tween, camera flash, key-icon HUD state, reset | `Boot` (audio), `Level.spawnKey` tween, `Play.update` |

The three bug fixes made during the revival (fade `.once`, spider-array reset,
`gotoNextLevel` lifecycle) belong in the steps that introduce those systems
(`step-14`, `step-09`, `step-14` respectively) — bake them in so no step ships a
known bug.

## Presenter workflow

```bash
git switch --detach step-07-jumping   # jump to any step
# ...teach, live-code toward the next step...
git switch --detach step-08-collectable-coins
git diff step-07-jumping step-08-collectable-coins   # the exact delta
```

## Verification (do not skip)

Every tagged step must at least typecheck; the runnable ones must boot. Add a
`scripts/verify-steps.sh` that, for each tag: checks it out, `npm ci`, `npm run
typecheck`, and `npm run build` from `step-06` onward. A step that doesn't build is
a broken slide.

## Effort & sequencing

- Rebuilding 16 forward commits in Phaser 4 is the bulk of the work — estimate a
  focused day, since the "answer key" (`v4`) already exists to copy from.
- Do it on `v4-workshop`; only publish tags once `git diff v4 v4-workshop` is empty.
- Skip segmenting `v3-revival` entirely — not worth the effort given it's slated for
  retirement.

## Open decisions for later

- Tag prefix: `step-` (this doc) vs. `v4/` namespacing — pick before publishing tags.
- Whether the companion site links compare URLs per step (recommended) or checks out
  tags locally during the talk.

# Revival & Modernization Plan — Phaser 3 Platform Jumper

Companion to the [Phaser 3 Platform Jumper Workshop](https://idyllic-torrone-cf0e08.netlify.app/).
Plan authored 2026-07-10.

## ✅ Execution status (2026-07-10)

All four stages executed. Git history re-initialized with a commit per stage.

| Stage | Status | Marker |
|-------|--------|--------|
| 0 Reproducibility baseline | ✅ done | commit `Stage 0` |
| 1 Phaser 3.90 + tooling     | ✅ done | commit `Stage 1` |
| 2 Verify 3.90 + fix bugs    | ✅ done | tag `v1.0-phaser3` (branch `main`) |
| 3 Phaser 4.2 migration      | ✅ done | tag `v2.0-phaser4` (branch `phaser4`) |

**Branch layout:** `main` = Phaser 3.90 (presentable). `phaser4` = Phaser 4.2.1.
Both boot cleanly in Chrome with 0 console errors and 0 failed asset requests;
movement, jump, coin collection + scoring, RetroFont HUD all verified via screenshots.

**Phaser 4 migration findings (beyond the original plan):**
- Phaser 4's ESM build no longer sets a `window.Phaser` global → every module now
  has an explicit `import Phaser from 'phaser'` (fixes runtime `Phaser is not defined`).
- Phaser 4's generated `.d.ts` trips strict lib-checking → added `skipLibCheck: true`.
- Renderer rewrite caused **no** visual/behavioral regressions; RetroFont, tweens,
  animations, arcade physics all work unchanged.

**Not yet done (optional polish, tracked below as Stage 4 + Stage 3 step 5):**
- `noImplicitAny` still `false`; the pervasive `any`s are not yet typed.
- README still carries the "DRAFT" disclaimer; lifecycle `console.log`s remain.
- Explicit Phaser imports were added on `phaser4` only; `main` still relies on the
  ambient global (works, but could be backported for consistency).

## Goal

Revive this workshop project, bring it up to modern releases, and make it presentable
again. Strategy: **upgrade to Phaser 3.90 → verify → migrate to Phaser 4.2**.

## Current stack vs. latest (2026-07-10)

| Dependency | Have    | Latest            | Notes |
|------------|---------|-------------------|-------|
| Phaser     | 3.55.2  | 4.2.1 / 3.90.0    | Phaser 4 is a renderer rewrite (Apr 2026) |
| Vite       | 3.1     | 8.1.4             | 5 majors behind |
| ESLint     | 8.25    | 10.6.0            | flat-config only now; `.eslintrc.cjs` is dead |
| TypeScript | *none*  | 7.0.2             | `build` runs `tsc` but TS isn't in package.json |

## 🚩 Biggest revival risk: assets are not in the repo

`Boot.ts` loads all images/audio from a hardcoded S3 bucket
(`ninja-code-club.s3.us-west-1.amazonaws.com`). `public/` has only a favicon,
stylesheet, and one screenshot. If that bucket disappears, the game is unpresentable.
**Vendoring the assets locally is step one.** (Assets are CC0 Kenney art per README.)

---

## Stage 0 — Reproducibility baseline
1. `git init`, reconnect remote, commit current frozen state as rollback point.
2. Vendor all S3 assets into `public/images` + `public/audio`; point `setBaseURL('')`.
3. Add `typescript` to devDependencies.
4. `npm install && npm start` on existing versions — confirm it runs before upgrading.

**Exit:** game runs locally with zero external network calls.

## Stage 1 — Upgrade to Phaser 3.90 + tooling
1. Bump: `phaser@3.90`, `vite@8`, `typescript@5.x`, `eslint@9`.
2. Fix tsconfig typo: `node_module/phaser/types` → `node_modules/phaser/types`.
3. Migrate ESLint to flat config (`eslint.config.js`) with `typescript-eslint`.
4. Add Prettier + `lint`/`format` scripts.
5. Resolve Phaser 3.60+ breaking changes:
   - Collision/overlap callbacks → `ArcadePhysicsCallback`; process-callback `null` → `undefined`.
   - Verify `body.touching`/`body.blocked` (Hero/Spider wall-turn, stomp).
   - Verify `RetroFont.Parse` + `cache.bitmapFont.add` (score font).
6. `npx tsc --noEmit`, fix fallout.

**Exit:** clean tsc, clean lint, `npm run build` succeeds.

## Stage 2 — Verify Phaser 3.90 (verify gate)
Manual playtest checklist (no automated tests exist):
- [ ] Hero run/jump/fall/idle animations
- [ ] Coin collect + sound + score increments (RetroFont `X` counter)
- [ ] Key collect + HUD key icon flips to frame 1
- [ ] Door opens only with key AND touching-down → advances level
- [ ] Spider crawl, wall reverse, stomp kill, side-touch kills hero
- [ ] Death → fade → restart works **once**
- [ ] Level 1 → 2 → wraps to 1

Fix real bugs found in review while here:
- `Level.spiders` never reset in `loadLevel` → leaks across levels.
- `gotoNextLevel`/`gameOver` use `.on('camerafadeoutcomplete')` → change to `.once()`.
- `gotoNextLevel` calls `scene.start('Play')` AND `gotoLevel()` on the stale `Level`.

Tag `v1.0-phaser3` — known-good presentable checkpoint.

## Stage 3 — Migrate to Phaser 4.2 (branch `phaser4`, only after Stage 2 green)
1. Bump `phaser@4.2`; TypeScript can go to 7.x.
2. Renderer: Phaser 4 is WebGL-first; verify `Phaser.AUTO` + canvas fallback.
3. API audit: Sprite subclassing (Hero/Spider), Animations, RetroFont/bitmap font,
   tweens (`spawnKey`), loader (`Boot`).
4. Re-run full Stage 2 checklist on Phaser 4.
5. Turn `noImplicitAny` back **on**; type the `any`s (`key`, `door`, HUD icons, callbacks).

**Exit:** full checklist passes; tag `v2.0-phaser4`.

## Stage 4 — Presentation polish (parallel, low priority)
- Rewrite README (drop "DRAFT / major pieces missing"; add run steps, controls, screenshot).
- Strip lifecycle `console.log`s from Boot/Play.
- `export var gameConfig` → `const`, typed `Phaser.Types.Core.GameConfig`.
- Replace stringly-typed `props.forEach(...)` in `Play.initLevel` with explicit assignments.
- Note in workshop site which Phaser version each branch targets.

---

## Code quality notes (from review)

**Real bugs**
- `Level.spiders` accumulates across levels (never reset).
- Camera fade uses `.on` not `.once` → listener leak, multi-fire on later transitions.
- `gotoNextLevel` lifecycle muddled (start + stale gotoLevel).

**Type safety (theme):** `noImplicitAny: false` masks pervasive `any` (`key`, `door`,
HUD icons, most callback params). Highest-value cleanup.

**Nits:** `var`→`const` config; unused `left`/`right` in `spawnEnemyWalls`; lifecycle
`console.log`s; inconsistent `Phaser` global vs. import; README DRAFT disclaimer.

**Strengths:** clean scene/entity architecture, entities as `Arcade.Sprite` subclasses,
data-driven JSON levels — a good teaching artifact.

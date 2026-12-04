# Ricks-Style Visual & Engine Upgrade Guide (Indian History Edition)

Derived from inspecting the 10 reference shorts (`50–67 s`, `30 fps`, `9:16`), this guide documents the upgraded helpers built into `kit/engine/` and `kit/tools/`.

## 1. Signature Shot Recipes
- **Low-Angle Rolling Prop POV (Hook)**: Place camera `0.25–0.4 m` off the ground looking past a rolling cannonball, Mysore rocket, or cart wheel toward a moonlit camp or fort gate.
- **Wide Establishing + Atmospheric Depth**: Pull back to `18–30 m` showing `addGrassPatch` swaying in the foreground, painted hills/forts behind, and a warm horizon or moon disc.
- **Doorway / Arch Depth Reveal**: Frame a character inside a royal darbar tent or fort arch (`carpet` + `tentFabric` + `addSunBeam`) while another character peeks through the doorway.
- **Underground Cutaway Cross-Section**: Stack a grass/road surface above a `strata` soil cross-section block to reveal secret fort tunnels, baolis (stepwells), or siege mines.
- **Ghosted Flashback / Crowd Overlay**: Pass `alpha: 0.35–0.55` in `actorsAt` for semi-transparent memory, rumor, or imagined-crowd characters layered over the scene.
- **Extreme Mechanical Prop Close-Up**: Tight `FOV 32–36` shot on a rocket rack, lock, seal, or trapdoor with `addTrajectory` showing the projectile/ricochet path + `fxSpark`.
- **Impact Gag Beat**: Combine `fxShockwave` + `headTilt` / flying headgear card (`helmetCard` or detached turban) + 7-frame camera kick.

## 2. New Engine Helpers (`kit/engine/main.js` & `motion.js`)
- `addGrassPatch(parent, { x, y, z, w, d, count, h, seed, col })` — call `.update(f)` in `worldState`.
- `addSunBeam(parent, { x, y, z, rTop, rBot, h, rx, rz, color, opacity })` — warm volumetric light shaft through fort arches/windows.
- `addCampfire(parent, { x, y, z, intensity })` — warm flickering `PointLight` + flame + rising smoke puffs; call `.update(f)`.
- `addRain(parent, { x, y, z, w, h, d, count, speed })` — diagonal rain streaks; call `.update(f)`.
- `addTrajectory(parent, pts, { color, radius, opacity })` — glowing projectile/ricochet beam.
- `scope: true` in `camAt(f)` / `worldAt(f)` — circular spyglass/telescope vignette + crosshair.
- `impactKick(f0, amp)`, `flashAt(f, f0, dur)`, `crowdMarch(f, f0, count, opts)`, and `RICKS_LIGHTS` (`day`, `golden`, `nightCamp`, `stormBlue`, `darbarTorch`) in `motion.js`.

## 3. New Procedural Textures (`kit/engine/paint.js`)
- `sandstone(seed, hue, sat, lig)` — red/ochre Indian fort stone masonry.
- `cobble(seed)` — palace/courtyard cobblestone road.
- `carpet(seed, bg, accent)` — ornate royal darbar rug with gold border & medallion.
- `tentFabric(seed, c1, c2)` — striped darbar tent / shamiana fabric.
- `strata(seed)` — underground cutaway soil & rock layers.
- `parchmentDoc(seed, title, subtitle)` — royal farman / vintage headline card.
- `mapTable(seed, label)` — overhead painted kingdom/campaign map.

## 4. Indian Cast, Poses & VFX Cards (`kit/engine/roman.js`)
- **Outfits (`OUTFITS`)**: `dhoti_kurta`, `rajput_king`, `maratha_armor`, `mughal_courtier`, `scholar_monk`, `british_officer`, `village_artisan`.
- **New `opts`**: `sit: true` (seated legs on bed/throne/ledge), `sweat: true` (temple sweat drop), plus `O.turban`, `O.crown`, `O.tilak`.
- **New VFX Cards**: `fxShockwave(p, k, col)`, `fxSpark(p, k, col)`, `fxShine(p, k)`.

## 5. Word-Pop Captions (`kit/tools/captions.py`)
- Run `CAPTIONS=1 bash finish.sh "Title"` (requires `work/words.json` from `timing.py`) to burn in bold white + thick black-outline 1–2 word pop-in captions in the lower-middle third.

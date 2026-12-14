# SCENE_CONTEXT — <Project Title>

> Keep compact (`~60–120` lines). Read this + `GEMINI.md` at session start instead of scanning every script.

## Current Status
- **Active `.blend` checkpoint:** `scenes/<project>_v001.blend`
- **Blender Version & Engine:** Blender 4.x / 5.x · Cycles (`AgX`)
- **Completed Phases:** Phase 0 (Bootstrap), Phase 1 (Shell)
- **Active Phase / Exact Next Step:** Phase 2.1 — Build kitchen millwork in `03_MILLWORK` and run `verify_scene.py`.

## Coordinate & Collection Map
- **Origin `(0, 0, 0)`:** <e.g., Southwest exterior corner at finished ground floor `Z = 0.00 m`>
- **Collections:** `00_ENV`, `01_STRUCTURE`, `02_ENVELOPE`, `03_MILLWORK`, `04_FURNITURE`, `05_LIGHTING`, `06_CAMERAS`
- **Hero Cameras:** `CAM_01_LivingWide` (`26 mm`, `shift_y = 0.06`), `CAM_02_KitchenIsland` (`35 mm`, `shift_y = 0.04`)

## Script Index (1 line per module)
- `src/coords.py` — Parametric metric constants & room bounds from `ARCH_SPEC.md`
- `src/materials.py` — Principled BSDF v2 library (`Non-Color` data maps, Cycles glass bypass)
- `src/verify_scene.py` — Automated dimensional, grounding, non-manifold, and BVH overlap checks
- `build_all.py` — Deterministic full-scene rebuild entry point

## Verification Baseline
- `verify_scene.py`: PASS (`0` non-manifold, `0` unapplied scales, `0` BVH overlaps)
- Latest visual proof: `renders/v001_plan_cutaway.png`, `renders/v001_cam01_clay.png`

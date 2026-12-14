# Worked Example: `/brief` + `/plan` Output (42 m² Studio Apartment)

## 1. Excerpt from `/brief` (`ARCH_SPEC.md`)
- **Program:** 42 m² contemporary studio (`6.00 × 7.00 m`, `2.75 m` clear ceiling height).
- **Palette:** Off-white matte plaster (`#EAE6DF`, roughness `0.78`), warm slatted oak, honed travertine countertop, matte black aluminum mullions.
- **Compliance:** ABNT NBR 9050 (`>= 0.90 m` circulation corridors, `0.80 m` clear entry door, `1.50 m` turning circle in living/kitchen).
- **Hero Cameras:** `CAM_01_LivingWide` (`26 mm`, `Z = 1.52 m`, `X = 90°`, `shift_y = 0.05`), `CAM_02_KitchenDetail` (`38 mm`, `Z = 1.48 m`, `X = 90°`).

## 2. Excerpt from `/plan` (`ARCH_PLAN.md`)
| Phase | Deliverable | Exit Proof |
|---|---|---|
| **Phase 0** | `METRIC` (`1.0`), `AgX`, collections `00_ENV..06_CAMERAS`, `src/coords.py` | `verify_scene.py` passes |
| **Phase 1** | `0.20 m` exterior walls, `0.15 m` bath partition, `0.20 m` floor/ceiling slabs, window opening | Plan cutaway screenshot + `<= 2 mm` room bounds |
| **Phase 2** | Kitchen cabinetry (`0.60 m` deep, `0.90 m` counter, `3 mm` door reveals) + linked dining chairs | BVH overlap = `0`, grounding `Z = 0.00` |
| **Phase 3** | Principled BSDF v2 (`Non-Color` maps), Nishita sky + warm `2800K` under-cabinet LEDs, 2-point cameras | Clay pass + Cycles `64`-sample preview approved |

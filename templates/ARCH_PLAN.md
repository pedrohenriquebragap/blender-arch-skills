# ARCH_PLAN — <Project Title>

Dependency-ordered spatial phases derived from `ARCH_SPEC.md` and governed by `ARCH_STANDARDS.md`.

---

## Phase 0: Scene Bootstrap & Context
| # | Task | Verification Criteria | Status |
|---|---|---|---|
| 0.1 | Configure `METRIC` (`1.0`), `AgX`, canonical collections `00_ENV..06_CAMERAS` | `verify_scene.py` passes unit/collection checks | `[ ]` |
| 0.2 | Create `src/coords.py`, `src/materials.py`, `GEMINI.md`, `SCENE_CONTEXT.md` | Modular `build_all.py` runs cleanly | `[ ]` |

## Phase 1: Structural Shell & Openings
| # | Task | Verification Criteria | Status |
|---|---|---|---|
| 1.1 | Model slabs, exterior/interior walls, and roof with real thicknesses | `verify_scene.py` confirms room clear dimensions within `2 mm` | `[ ]` |
| 1.2 | Cut door/window openings and add frames, mullions, sills, baseboards | Top-down cutaway + isometric `get_viewport_screenshot` verified | `[ ]` |

## Phase 2: Millwork, Furniture & Staging
| # | Task | Verification Criteria | Status |
|---|---|---|---|
| 2.1 | Build kitchen/wardrobe millwork with `2–3 mm` reveals & toe-kicks | Grounding `Z` check + BVH overlap check pass | `[ ]` |
| 2.2 | Place furniture using linked instances for repeated chairs/fixtures | NBR 9050 / Neufert clearance assertions pass | `[ ]` |

## Phase 3: PBR Materials, Lighting & Hero Cameras
| # | Task | Verification Criteria | Status |
|---|---|---|---|
| 3.1 | Apply Principled BSDF v2 materials (`Non-Color` on data maps) | Zero `Material.001`; proper wood grain & UV scale | `[ ]` |
| 3.2 | Set Nishita/HDRI daylight + practical accents + 2-point cameras (`shift_y`) | Clay pass + Cycles preview `render_still` approved | `[ ]` |

## Phase 4: QA & Client Delivery
- [ ] Run `/compliance` and `/renderperf`.
- [ ] Run `/deliver` parallel fan-out (`arch-scene-reviewer`, `structural-integrity-auditor`, `scene-qa-engineer`) for final GO/NO-GO.

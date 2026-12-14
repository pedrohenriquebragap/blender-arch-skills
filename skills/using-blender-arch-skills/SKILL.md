---
name: using-blender-arch-skills
description: Single-entry router and index for all 26 Blender architectural design, parametric bpy modeling, and ArchViz lifecycle guides. Use at the start of any Blender architectural session to load the right workflow on demand.
---

# Using Blender Arch Skills

## Overview

`blender-arch-skills` is the Antigravity-native architectural engineering and photorealistic ArchViz lifecycle layer built for Blender 4.x/5.x (`bpy` + `blender-copilot-mcp`).

To minimize always-on prompt overhead, all **26 lifecycle guides** live inside this skill's `references/<name>/<name>.md` folder rather than being registered as separate top-level skills. Shared checklists and technical guides live in the plugin root's `references/*.md`, and reusable templates live in `templates/`.

## When to Use

- Starting any Blender architectural, interior design, facade, or ArchViz session (`/brief`, `/standards`, `/plan`, `/build`, `/verify`, `/review`, `/cleanup`, `/context`, `/compliance`, `/renderperf`, `/deliver`).
- Routing a Blender task to the right lifecycle guide and pairing it with specialist personas (`agents/*.md`) and `blender-copilot-mcp` tools.
- Resuming an existing Blender project cleanly via `SCENE_CONTEXT.md`.

## Process

1. **Confirm Scene Context & Metric Scale:** Read `GEMINI.md` and `SCENE_CONTEXT.md` if present; confirm `METRIC` (`scale_length = 1.0`) and active Blender connection (`blender_status` / `get_scene_info`).
2. **Pick and Read the Lifecycle Guide(s) Below:** Read the matching `references/<name>/<name>.md` file relative to this skill's directory before mutating any `.blend` scene or `bpy` script.
3. **Consult Shared Checklists & MCP Patterns:** Check the plugin root's `references/blender-mcp-and-bpy-patterns.md` (including Blender 4.x/5.x and MCP schema notes) and `references/definition-of-done.md` before marking any phase complete.

### Lifecycle Guide Index (26 guides)

**Define**
- **client-brief-interview**: Extracts the architectural program, room list, target area, style direction, daylight/mood, and budget/scope constraints. File: `references/client-brief-interview/client-brief-interview.md`
- **concept-and-massing-refine**: Refines raw architectural concepts into clean massing proportions, circulation flow, solar orientation, and facade rhythm. File: `references/concept-and-massing-refine/concept-and-massing-refine.md`
- **arch-spec-driven-design**: Writes `ARCH_SPEC.md` (or delta specs) with metric room schedules, material palettes, camera briefs, and technical boundaries. File: `references/arch-spec-driven-design/arch-spec-driven-design.md`

**Plan & Standards**
- **arch-standards-and-constraints**: Establishes `ARCH_STANDARDS.md` with metric tolerances, Outliner conventions, poly/VRAM budgets, and render quality floors. File: `references/arch-standards-and-constraints/arch-standards-and-constraints.md`
- **arch-planning-and-phasing**: Breaks `ARCH_SPEC.md` into dependency-ordered architectural build phases (`ARCH_PLAN.md`) with visual & geometric exit gates. File: `references/arch-planning-and-phasing/arch-planning-and-phasing.md`

**Build**
- **incremental-scene-building**: Builds architectural phases in thin, verifiable spatial slices with viewport proof and `.blend` checkpoints. File: `references/incremental-scene-building/incremental-scene-building.md`
- **procedural-bpy-architecture**: Structures modular, parametric `bpy`/`bmesh` Python scripts (`coords.py`, `materials.py`, `build_all.py`) and Geometry Nodes. File: `references/procedural-bpy-architecture/procedural-bpy-architecture.md`
- **interior-and-facade-composition**: Models realistic architectural detailing — wall/slab thickness, bevels, baseboards, mullions, reveals, and furniture staging. File: `references/interior-and-facade-composition/interior-and-facade-composition.md`
- **verification-driven-modeling**: Drives architectural modeling with automated `bpy` dimensional assertions, grounding checks, and Prove-It bug reproduction. File: `references/verification-driven-modeling/verification-driven-modeling.md`
- **blender-context-engineering**: Maintains `GEMINI.md` and compact `SCENE_CONTEXT.md` (~60–120 lines) for token-efficient multi-session Blender handoffs. File: `references/blender-context-engineering/blender-context-engineering.md`
- **reference-and-code-grounded-design**: Grounds dimensions, clearances, and materials in ABNT NBR 9050/15575, Neufert, ISO 21542, and real-world specs. File: `references/reference-and-code-grounded-design/reference-and-code-grounded-design.md`
- **adversarial-design-review**: Stress-tests floor plans, structural load paths, circulation bottlenecks, and daylighting before heavy detailing. File: `references/adversarial-design-review/adversarial-design-review.md`

**Verify**
- **viewport-and-render-inspection**: Performs multi-angle viewport captures, plan cutaways, clay renders, and visual defect triage. File: `references/viewport-and-render-inspection/viewport-and-render-inspection.md`
- **scene-debugging-and-recovery**: Diagnoses broken normals, z-fighting, fireflies, black glass, missing textures, and crashing `bpy` scripts. File: `references/scene-debugging-and-recovery/scene-debugging-and-recovery.md`

**Review & Optimize**
- **scene-review-and-quality**: Five-axis review of dimensions, topology, Outliner hygiene, material/lighting realism, and performance. File: `references/scene-review-and-quality/scene-review-and-quality.md`
- **scene-and-script-simplification**: Simplifies bloated `bpy` scripts, deduplicates mesh data-blocks via linked instances, and cleans orphan data. File: `references/scene-and-script-simplification/scene-and-script-simplification.md`
- **structural-and-geometry-integrity**: Audits constructability, gravity/grounding, non-manifold geometry, inverted normals, and BVH overlaps. File: `references/structural-and-geometry-integrity/structural-and-geometry-integrity.md`
- **render-and-viewport-optimization**: Optimizes Cycles/EEVEE render times, VRAM, adaptive sampling, denoising, light paths, and architectural glass. File: `references/render-and-viewport-optimization/render-and-viewport-optimization.md`
- **spatial-accessibility-and-ergonomics**: Audits corridors, door widths, wheelchair turning circles, counter heights, and stair ergonomics (NBR 9050/Neufert). File: `references/spatial-accessibility-and-ergonomics/spatial-accessibility-and-ergonomics.md`
- **archviz-art-direction-auditing**: Audits 2-point perspective (`shift_y`), AgX exposure, material response, lighting mood, and photographic framing. File: `references/archviz-art-direction-auditing/archviz-art-direction-auditing.md`

**Deliver**
- **blend-versioning-and-git-workflow**: Structures Git + Git LFS for `.blend`/textures, `.py` script versioning, and milestone snapshots. File: `references/blend-versioning-and-git-workflow/blend-versioning-and-git-workflow.md`
- **headless-render-and-ci-automation**: Automates headless Blender builds, camera batch renders, and verification scripts via CLI/CI. File: `references/headless-render-and-ci-automation/headless-render-and-ci-automation.md`
- **asset-migration-and-blender-upgrades**: Plans and executes safe Blender 3.x → 4.x → 5.x upgrades (Principled v2, EEVEE, Compositor, auto-smooth). File: `references/asset-migration-and-blender-upgrades/asset-migration-and-blender-upgrades.md`
- **arch-documentation-and-design-log**: Maintains architectural ADRs, room/material schedules, `ARCH_SPEC.md`, and `SCENE_CONTEXT.md`. File: `references/arch-documentation-and-design-log/arch-documentation-and-design-log.md`
- **scene-telemetry-and-render-logging**: Logs polycount, VRAM, orphan data-blocks, and Cycles render benchmarks across milestones. File: `references/scene-telemetry-and-render-logging/scene-telemetry-and-render-logging.md`
- **client-delivery-and-archviz-packaging**: Runs pre-delivery `/deliver` parallel QA fan-out, packs textures, exports formats, and synthesizes GO/NO-GO. File: `references/client-delivery-and-archviz-packaging/client-delivery-and-archviz-packaging.md`

## Common Rationalizations

- *"The Python script ran without errors, so the room must look right."* → Scripts silently produce floating furniture, inverted normals, or clipped openings. Always verify geometrically AND visually.
- *"I'll fix units, bevels, and naming right before final render."* → Unapplied scales and unorganized Outliners cascade across every modifier, UV, and material.

## Red Flags

- Mutating a Blender scene without verifying `METRIC` (`scale_length = 1.0`) first.
- Using `measure_overlap` (AABB-only) as proof of zero z-fighting or calling non-existent MCP tools like `pack_all`.

## Verification

- Matching lifecycle guide (`references/<name>/<name>.md`) identified and read before editing the scene.
- `GEMINI.md` and `SCENE_CONTEXT.md` consulted at session start.

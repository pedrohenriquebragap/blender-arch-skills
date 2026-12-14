---
name: archviz-art-direction-auditing
description: Audits Blender architectural renders and viewport frames across architectural photography composition, 2-point perspective, lighting hierarchy, color harmony, PBR material storytelling, and staging realism with P0-P3 triage. Use when critiquing clay passes, lighting tests, or final ArchViz renders.
---

# ArchViz Art Direction Auditing

## Overview

Even a dimensionally accurate, bug-free Blender scene can still look like a flat 2005 real-estate render if camera composition, lighting mood, and material storytelling are neglected. This skill applies editorial architectural photography standards (ArchDaily / Dezeen) to diagnose and eliminate "CG tells" with prioritized P0–P3 remediation.

## When to Use

- After setting up hero cameras and lighting (Phase 6).
- When a render looks "plastic", "flat", "empty", or "AI/CG-like" and needs targeted elevation.
- Prior to final client presentation or portfolio rendering.

## Process

1. **Inspect Hero Camera Captures** (`render_still` clay + full Cycles preview) alongside camera parameters (`set_camera` / `bpy.data.cameras`).
2. **Audit Five Editorial Pillars:**
   - **Camera & Perspective:** Strictly vertical verticals (`rotation_euler.x == 90°`, vertical framing via `camera.data.shift_y`), tripod eye height (`1.45–1.60 m`), natural focal length (`24–28 mm` wide interiors, `35–50 mm` vignettes, `50–85 mm` details — never `< 18 mm` fish-eye distortion), balanced foreground/midground/background depth.
   - **Lighting Hierarchy:** Dominant directional light carving sculptural shadows + secondary fill + warm practical accents (`2700–3000K` vs. `5500–6500K` daylight). Eliminate flat, shadowless over-lighting.
   - **Color Management & Exposure:** `AgX` view transform with intentional look contrast; clean highlight roll-off (no clipped white patches); rich non-crushed shadows.
   - **Material Micro-Realism:** Subtle roughness breakup, realistic albedo bounds (`0.03–0.85`), proper wood grain alignment, crisp bevel catchlights, architectural shadow gaps (*tabica*), and realistic glass reflections.
   - **Human Staging & Atmosphere:** Natural furniture groupings, slight organic chair/pillow variation, grounded rugs, realistic drapery, curated books/ceramics/foliage with varied heights.
3. **Triage Findings (P0–P3):**
   - **P0 (Unpresentable):** Tilted verticals, broken lighting, obvious floating/clipping, plastic shaders.
   - **P1 (CG Tell):** Missing baseboards/reveals, flat lighting, distorted lens, wrong wood grain, clipped highlights.
   - **P2 (Editorial Elevation):** Refined roughness variation, warmer practical accents, stronger foreground framing.
   - **P3 (Fine Polish):** Subtle compositor glare/bloom, delicate color grading, micro-detail accents.
4. **Apply Fixes & Re-Shoot:** Adjust cameras/lights/shaders in `bpy` or MCP (`set_camera` for position/focal length + `execute_code` for `cam.data.shift_y`, `light_modify`, `set_world_hdri`) and verify improvement with fresh `render_still` comparisons.

## Common Rationalizations

- *"I tilted the camera down 8° so more of the floor fits in the shot."* → Tilting tilts vertical walls and instantly ruins architectural photography. Keep `X = 90°` and use `camera.data.shift_y` instead.

## Red Flags

- Ultra-wide `< 18 mm` interior lenses stretching foreground sofas into surreal shapes.
- Uniform bright ambient lighting with no shadow direction or color temperature contrast.
- Pure sterile empty rooms with zero lived-in scale cues.

## Verification

- Zero P0 and P1 issues remain across all hero cameras.
- Updated `render_still` frames visually confirm vertical lines, sculpted light/shadow hierarchy, and believable PBR materials.

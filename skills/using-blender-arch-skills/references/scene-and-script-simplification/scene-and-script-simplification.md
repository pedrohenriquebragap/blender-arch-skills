---
name: scene-and-script-simplification
description: Simplifies Blender Outliner hierarchies, converts duplicate meshes to linked instances, deduplicates materials/textures, purges orphan data-blocks, and refactors repetitive bpy scripts without altering visual output. Use when a scene or script has accumulated clutter during iteration.
---

# Scene & Script Simplification

## Overview

Iterative architectural design naturally leaves behind clutter: `Cube.023`, `Material.004`, 12 unlinked copies of the same dining chair, orphan textures eating VRAM, and copy-pasted `bpy` helper code. This skill cleans and simplifies both the `.blend` scene and Python scripts while **preserving 100% visual parity**.

## When to Use

- After intense iterative modeling or prototyping phases.
- When `scene_stats` shows bloated triangle counts, duplicate materials, or orphan data-blocks.
- When `bpy` builder scripts have grown repetitive or hard to maintain.

## Process

1. **Establish Visual Baseline & Backup:**
   - Save a `.blend` backup checkpoint (`project_pre_cleanup.blend`).
   - Capture baseline `get_viewport_screenshot` images from hero cameras and record baseline `scene_stats`.
2. **Simplify the Blender Scene:**
   - **Outliner Hygiene:** Move stray objects into `00_ENV`–`06_CAMERAS` (`scene_move_to_collection`) and rename generic objects (`Cube.*`, `Plane.*`) to semantic architectural names.
   - **Linked Instancing:** Replace identical repeated objects (chairs, stools, recessed spotlights, louver slats, cabinet handles) with linked mesh data-blocks (`obj.data = template.data`).
   - **Material & Image Deduplication:** Remap `MAT_Oak.001` / `MAT_Oak.002` back to `MAT_Oak`; remap duplicated texture images to a single data-block.
   - **Purge Orphans:** Run `scene_cleanup` / `bpy.ops.outliner.orphans_purge(do_recursive=True)` to drop unused meshes, materials, and images.
3. **Simplify `bpy` Scripts:**
   - Extract repeated `bmesh` / cabinet / wall / material snippets into clean parameterized functions in `src/geom_utils.py` or `src/materials.py`.
   - Remove dead commented-out experiments and hardcoded magic numbers (move to `src/coords.py`).
4. **Prove Visual Parity & Improvement:**
   - Re-run `verify_scene.py` and re-capture hero camera screenshots to verify identical visual composition.
   - Compare before/after `scene_stats` (unique meshes, materials, orphans, VRAM).

## Common Rationalizations

- *"Cleaning up the Outliner doesn't change the pixels."* → Cluttered scenes break clay overrides, cause accidental edits, bloat VRAM, and make client revisions painful.

## Red Flags

- Running destructive cleanup or `orphans_purge` without saving a backup `.blend` first.
- Accidentally unlinking or deleting a shared material/mesh still referenced by a collection instance or geometry node.
- Changing architectural dimensions or materials during a "simplification" pass.

## Verification

- Before/after hero screenshots confirm visual parity.
- `scene_stats` confirms zero orphan data-blocks, reduced unique mesh/material count, and clean Outliner hierarchy.
- `verify_scene.py` remains 100% green.

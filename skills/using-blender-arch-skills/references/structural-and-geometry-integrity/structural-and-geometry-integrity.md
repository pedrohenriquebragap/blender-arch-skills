---
name: structural-and-geometry-integrity
description: Hardens Blender architectural scenes against unbuildable geometry, non-manifold meshes, inverted normals, z-fighting, unapplied scales, missing textures, and unsafe bpy script operations. Use when auditing geometry health, preparing for export, or hardening a production scene.
---

# Structural & Geometry Integrity

## Overview

Architectural models must withstand close-up Cycles renders, real-time glTF/USD exports, and client design revisions without falling apart. This skill hardens both the **physical constructability** of the architecture and the **geometric/data integrity** of the `.blend` file and `bpy` scripts.

## When to Use

- After completing structural shell, openings, and millwork phases.
- Before exporting to glTF, FBX, USD, or handing a `.blend` file to another artist/client.
- Before running destructive batch operations (`modifier_apply_all`, boolean merges).

## Process

1. **Audit Constructability (`references/structural-safety-checklist.md`):**
   - Verify continuous vertical load paths (roof → walls/beams → columns → slabs → ground).
   - Confirm all walls, slabs, roofs, and glass panes have real 3D thickness (zero single-plane walls).
   - Check exterior envelope joints for light leaks or open seams.
2. **Audit Mesh & Transform Integrity:**
   - Run `mesh_quality_check` across all structural and hero meshes: fix non-manifold edges, loose vertices, zero-area faces, and duplicate vertices (`merge_by_distance`).
   - Recalculate outward normals (`bmesh.ops.recalc_face_normals`) and eliminate any negative object scales.
   - Apply all non-unit object scales (`scale == (1, 1, 1)`).
   - Run `measure_overlap` / BVH overlap checks to eliminate coplanar z-fighting and unintended interpenetrations.
3. **Harden Scene & Script Safety:**
   - Ensure `bpy` scripts never wipe unowned collections or call `read_factory_settings` blindly.
   - Verify all external image textures exist on disk (`bpy.data.images`) and convert paths to relative (`bpy.ops.file.make_paths_relative()`) or pack for delivery.
   - Save a frozen versioned `.blend` snapshot before any destructive modifier application.

## Common Rationalizations

- *"Inverted normals don't matter in Cycles."* → Inverted normals break glass refraction (IOR flips inside-out), bevels, solidify direction, backface culling, and every glTF/FBX/Unreal/Unity export.
- *"That floating shelf is only 4 mm off the wall."* → At 4K resolution, Cycles casts a sharp dark contact shadow gap behind floating wall fixtures.

## Red Flags

- Any mesh with negative scale (`-1.0`) or unapplied non-uniform scale.
- Coplanar faces sharing identical coordinates (floor finish + slab top at `Z = 0.0`).
- Missing external textures or broken absolute paths (`C:\Users\...\Downloads\wood.jpg`).

## Verification

- `mesh_quality_check` reports zero Critical non-manifold/normal issues on structural and hero meshes.
- Zero z-fighting or unintended overlaps in `measure_overlap`.
- Zero missing image textures and zero unapplied/negative scales.

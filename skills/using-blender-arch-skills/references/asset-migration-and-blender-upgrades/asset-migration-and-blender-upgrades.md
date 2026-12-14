---
name: asset-migration-and-blender-upgrades
description: Manages safe migration of legacy .blend files, Blender 3.x to 4.x/5.x bpy API changes (Principled BSDF v2, EEVEE Next, AgX, Smooth by Angle), and replacing blockout proxies with production architectural assets. Use when upgrading Blender versions or swapping placeholder furniture/assets.
---

# Asset Migration & Blender Upgrades

## Overview

Upgrading an architectural library from Blender 3.6 to 4.x/5.x — or swapping early clay massing proxies for production hero furniture — can silently break shaders, normals, lighting exposure, and scale transforms. This skill provides a safe, reversible migration process.

## When to Use

- Opening or migrating legacy `.blend` files and `bpy` scripts from Blender 3.x to Blender 4.x / 5.x.
- Replacing early blockout/proxy furniture or vegetation with high-detail PolyHaven, Sketchfab, or bespoke hero assets.
- Retiring outdated shader node groups or deprecated `bpy` helper modules.

## Process

1. **Snapshot Before Migrating:** Save a frozen copy (`<project>_pre_migration.blend`) and capture baseline hero camera screenshots.
2. **Handle Blender 3.x → 4.x / 5.x API & Pipeline Changes:**
   - **Color Management:** Migrate `Filmic` → `AgX` (`AgX - Medium High Contrast` or `Medium Contrast`) and re-verify highlight roll-off and exposure (AgX handles saturated highlights differently than Filmic).
   - **Principled BSDF v2 Sockets:** Update legacy scripts: `Specular` → `Specular IOR Level`, `Subsurface` → `Subsurface Weight`, `Coat` → `Coat Weight`, `Sheen` → `Sheen Weight`, `Transmission` → `Transmission Weight`, `Emission` → `Emission Color`.
   - **Auto Smooth Removal (Blender 4.1+):** Replace `mesh.use_auto_smooth = True` with smooth shading + `WeightedNormal` / `Bevel` / `Smooth by Angle` modifier.
   - **EEVEE & Blender 5.0 Changes:** In Blender 4.2–4.5 the engine ID is `'BLENDER_EEVEE_NEXT'`; in **Blender 5.0+** it reverted to `'BLENDER_EEVEE'` (and `scene.use_nodes` / `CompositorNodeComposite` are deprecated in favor of compositor node groups + `NodeGroupOutput`). Check `bpy.app.version` in portable scripts.
3. **Proxy-to-Hero Asset Swap (Expand/Contract Pattern):**
   - Import the new hero asset into a staging collection first (`io_import_file` / `download_polyhaven_asset` / `download_sketchfab_model`).
   - Audit its scale (convert `cm`/`mm` FBX/OBJ imports to `1:1` metric), apply transforms (`scale = (1,1,1)`), check triangle budget, fix inverted normals, and verify PBR shaders.
   - Align the hero asset precisely to the proxy's world bounding box and floor `Z` (`align_objects`, `snap_to_ground`), then unlink/remove the proxy.
4. **Verify Visual & Geometric Parity:** Re-run `verify_scene.py`, `mesh_quality_check`, and inspect before/after hero camera screenshots.

## Common Rationalizations

- *"I'll import the downloaded Sketchfab model directly into `04_FURNITURE` and scale it down by eye."* → Unaudited external assets bring 500k-tri bloat, broken normal maps, 100x scale mismatches, and `Material.014` clutter.

## Red Flags

- Modifying a legacy `.blend` in-place without a backup snapshot.
- Importing external `.fbx`/`.glb` assets without auditing scale, polycount, and texture paths.

## Verification

- Zero Blender 4.x/5.x deprecation or `KeyError` crashes when rebuilding from `bpy`.
- Migrated/swapped assets pass scale `(1,1,1)`, grounding, polycount budget, and visual inspection.

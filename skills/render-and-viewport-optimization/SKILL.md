---
name: render-and-viewport-optimization
description: Optimizes Cycles and EEVEE architectural render speed, VRAM usage, viewport responsiveness, linked instancing, texture resolution, light paths, and noise control without compromising photorealism. Use when renders are slow, noisy, hitting VRAM limits, or before batch rendering.
---

# Render & Viewport Optimization

## Overview

Architectural scenes easily bloat to 20M triangles and 16 GB of VRAM from uninstanced foliage, 8K textures on distant props, and misconfigured Cycles bounces. This skill applies disciplined, measurement-driven optimization (`references/render-performance-checklist.md`) to cut render times by 2–5x while keeping editorial photorealism intact.

## When to Use

- Viewport navigation lags or Cycles runs out of GPU VRAM.
- Renders take excessively long or suffer from persistent interior noise / fireflies.
- Preparing a multi-camera scene for batch headless rendering.

## Process

1. **Measure First (Never Optimize Blindly):**
   - Run `scene_stats`, `analyze_scene`, and `render_get_settings`.
   - Identify the top-10 heaviest mesh data-blocks, uninstanced duplicate meshes, largest `bpy.data.images` textures, and current Cycles light-path / sampling config.
2. **Optimize Geometry & Instancing:**
   - Convert all repeated assets (chairs, luminaires, louvers, tiles, balusters, trees) to linked instances (`obj.data` shared or Collection Instances).
   - Cap `Subdivision Surface` modifiers (`levels = 0–1` viewport, `render_levels = 1–2` render).
   - Decimate or simplify bloated imported props (`> 50k` tris for small decor) using `optimize_scene` / `Decimate` where silhouette is unaffected.
3. **Optimize Textures & VRAM:**
   - Cap hero surfaces at `2K–4K`, secondary furniture at `1K–2K`, small distant props at `512px–1K`.
   - Deduplicate repeated image data-blocks and purge orphans (`scene_cleanup`).
4. **Tune Cycles / EEVEE for ArchViz:**
   - Enable GPU compute (`OPTIX`/`CUDA`/`HIP`/`METAL`), `use_persistent_data = True` (for multi-camera batches), and `use_adaptive_sampling = True` (`0.05` preview, `0.015` proof, `0.008–0.01` final).
   - Enable OpenImageDenoise (`RGB_ALBEDO_NORMAL`, `ACCURATE`).
   - Set balanced light paths (`max = 10–12`, `diffuse = 4`, `glossy = 4`, `transmission = 8`, `transparent = 8`, `volume = 0` unless fog active), disable refractive/reflective caustics, set `sample_clamp_indirect = 8.0–10.0` (`direct = 0.0`).
   - Use **Architectural Glass** (`Light Path -> Is Shadow Ray` mixing `Glass BSDF` + `Transparent BSDF`) on window glazing so daylight floods interiors cleanly with minimal noise.
5. **Benchmark Before & After:** Compare render time, peak VRAM, and side-by-side visual quality on a hero camera.

## Common Rationalizations

- *"Let's drop diffuse bounces to 1 so it renders fast."* → Dropping diffuse bounces below 3–4 kills natural interior bounce light and makes rooms look dark and muddy. Keep `diffuse = 4` and optimize glass/instancing/clamping instead.

## Red Flags

- Optimizing without measuring baseline `scene_stats` and render time first.
- Leaving `sample_clamp_direct` low (which crushes HDR sun/lamp highlights).
- Duplicating high-poly plants or chairs without linked mesh data-blocks.

## Verification

- Measurable reduction in triangle count, VRAM, or render time documented.
- Side-by-side preview renders confirm zero degradation in lighting bounce or silhouette quality.

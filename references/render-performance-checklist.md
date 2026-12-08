# Cycles & EEVEE Render Performance Checklist

Practical budgets and Cycles/EEVEE settings for fast, noise-free, studio-grade architectural visualization.

## 1. Geometry & Instancing Budgets
- [ ] **Interior Scene Target:** `<= 3M` triangles (warn > 5M).
- [ ] **Exterior / Full House + Landscaping Target:** `<= 8M` triangles (warn > 15M).
- [ ] All repeated elements (chairs, louvers, downlights, tiles, railing posts, trees/shrubs) use **linked mesh data-blocks** or **Collection Instances**.
- [ ] `Subdivision Surface` modifiers capped at `levels = 0–1` (viewport) and `render_levels = 1–2` (render).
- [ ] Imported Sketchfab/CAD assets checked and decimated/cleaned if a single small prop exceeds `50k` triangles.

## 2. Texture & VRAM Discipline
- [ ] Hero architectural surfaces (flooring, feature stone/wood, main facade): `2K – 4K` (`2048–4096 px`).
- [ ] Secondary furniture & millwork: `1K – 2K`.
- [ ] Distant props & small decor: `512px – 1K`.
- [ ] Zero duplicated image data-blocks (`*.001`) and zero unused textures packed in `.blend`.

## 3. Cycles Production Presets (ArchViz)
- [ ] **Adaptive Sampling:** `True` (`threshold = 0.05` clay/preview, `0.015–0.02` client proof, `0.008–0.01` final hero).
- [ ] **Max Samples:** `64–128` preview, `256–512` interior final (with OIDN), `128–256` exterior final.
- [ ] **Denoiser:** `OPENIMAGEDENOISE` with `input_passes = 'RGB_ALBEDO_NORMAL'` and `prefilter = 'ACCURATE'`.
- [ ] **Light Paths:** `max_bounces = 10–12`, `diffuse_bounces = 4`, `glossy_bounces = 4`, `transmission_bounces = 8`, `transparent_max_bounces = 8`, `volume_bounces = 0` (set `2` only when volumetric fog is active).
- [ ] **Clamping:** `sample_clamp_direct = 0.0`, `sample_clamp_indirect = 8.0–10.0` (kills fireflies without flattening HDR highlights).
- [ ] **Caustics:** `caustics_reflective = False`, `caustics_refractive = False` for standard ArchViz interiors (massive noise reduction).
- [ ] **Architectural Glass:** Mix `Glass BSDF` with `Transparent BSDF` using `Light Path -> Is Shadow Ray` so sunlight enters windows cleanly without dark shadows or caustic fireflies.
- [ ] **Persistent Data:** `render.use_persistent_data = True` for multi-camera batch rendering.

## 4. EEVEE Next Checklist (Real-Time Walkthroughs)
- [ ] Raytracing enabled with balanced screen-space thickness; Irradiance Volume / Light Probes baked for interior bounce.
- [ ] Contact shadows / shadow map resolution tuned to prevent light leaks at thin walls (`>= 0.15 m` solid walls, never single planes).

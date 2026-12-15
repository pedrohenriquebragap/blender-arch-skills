# Architectural & ArchViz Definition of Done

A modeling phase, room, or final architectural scene is **NOT DONE** until every applicable item below is verified with concrete evidence.

## 1. Metric Precision & Scale
- [ ] `scene.unit_settings.system == 'METRIC'` and `scale_length == 1.0`.
- [ ] All structural dimensions, room widths/lengths, ceiling heights, and openings match `ARCH_SPEC.md` within tolerance (`±5 mm` structure, `±2 mm` millwork).
- [ ] All hero and structural objects have applied transforms (`scale == (1.0, 1.0, 1.0)`).
- [ ] Every floor-standing object rests cleanly on its host floor plane (`Z` delta `<= 2 mm`, zero floating or sunken geometry).

## 2. Geometry & Architectural Detailing
- [ ] Zero non-manifold errors, loose vertices, or inverted normals on structural/hero meshes (`mesh_quality_check`).
- [ ] Zero coplanar z-fighting faces or unintended interpenetrations (`measure_overlap`).
- [ ] Hard architectural edges have realistic micro-bevels (`1–5 mm`).
- [ ] Architectural junctions resolved: baseboards, ceiling shadow gaps (*tabica*) or cornices, door casings/frames, window mullions/sills, cabinet reveals (`2–3 mm`).
- [ ] Loose furniture (`04_FURNITURE`) meets ergonomic proportions, has real legs/frames/joinery with `1–3 mm` micro-bevels, subdivided organic upholstery/cushions with seams, base origin (`Z = 0`), and subtle organic placement variation (`2°–8°`).

## 3. Scene Organization & Reproducibility
- [ ] Objects organized into canonical collections (`00_ENV` through `06_CAMERAS`).
- [ ] Semantic naming on all objects, meshes, and materials (zero `Cube.001` or `Material.001`).
- [ ] Repeated assets use linked instancing.
- [ ] Orphan data-blocks purged (`scene_cleanup`).
- [ ] `bpy` builder scripts are committed in Git and run cleanly without errors.

## 4. Materials, Lighting & Composition
- [ ] Physically accurate `Principled BSDF` v2 materials (albedo `0.03–0.85`, roughness variation, fabric `Sheen Weight`, `Non-Color` on Roughness/Normal/Metallic maps, real-world UV scale, and aligned wood grain).
- [ ] Physically motivated lighting (calibrated sky/HDRI + realistic interior fixtures with color temperature hierarchy).
- [ ] Color Management set to `AgX`.
- [ ] Cameras set to architectural 2-point perspective (`rotation_euler.x == 90°`, vertical framing via `shift_y`), eye-level `1.45–1.60 m`, distortion-free focal lengths (`24–50 mm`).

## 5. Visual & Automated Proof
- [ ] Automated `bpy` verification script passes all assertions.
- [ ] Viewport screenshots (`get_viewport_screenshot`) or test renders (`render_still`) inspected from top-down plan cutaway + all hero cameras.
- [ ] Incremental `.blend` snapshot saved (and textures packed for delivery).

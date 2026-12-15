# ARCH_STANDARDS — <Project Title>

Written quality contract enforced across every phase and `/deliver` gate.

---

## 1. Units, Precision & Transform Hygiene
- Strict SI Metric: `unit_settings.system = 'METRIC'`, `scale_length = 1.0`, `length_unit = 'METERS'`.
- Dimensional tolerance: `<= 2 mm` (`0.002 m`) against `ARCH_SPEC.md`.
- Every object must have applied unit scale `(1.0, 1.0, 1.0)` (zero negative scales).

## 2. Canonical Outliner Collections & Naming
- `00_ENV` — Site, terrain, surrounding massing, sky/world references
- `01_STRUCTURE` — Slabs, columns, beams, stairs, structural walls
- `02_ENVELOPE` — Exterior/interior walls, windows, mullions, doors, roof
- `03_MILLWORK` — Cabinets, countertops, baseboards, niches, shelving
- `04_FURNITURE` — Sofas, tables, chairs, rugs, curtains, decor
- `05_LIGHTING` — Practical fixtures, area lights, portals
- `06_CAMERAS` — Hero & study cameras
- Semantic names only (e.g., `WALL_Ext_North`, `DOOR_Entry_Leaf`) — zero `Cube.001` or `Material.001`.

## 3. Architectural Realism & PBR Floors
- Micro-bevels (`1–5 mm`) on hard architectural edges; `2–3 mm` reveals on millwork doors/drawers.
- Loose furniture (`04_FURNITURE`): ergonomic `1:1` proportions, real legs/joinery + `1–3 mm` micro-bevels, organic subdivided cushions/seams (no rigid CG blocks), matte fabric roughness + `Sheen Weight`, aligned wood grain, base origin (`Z = 0`), zero floating/clipping, and subtle `2°–8°` staging variation.
- Color Management: `AgX` (`AgX - Medium Contrast` or `Medium High Contrast`).
- Non-color maps (Roughness, Metallic, Normal, Bump, Displacement) MUST use `colorspace_settings.name = 'Non-Color'`.
- 2-point architectural perspective on hero cameras (`rotation_euler.x == 90°`, framing via `camera.data.shift_y`).

## 4. Polycount, VRAM & Render Budgets
- Linked instancing (`bpy.data.objects.new(name, template.data)`) for all repeated chairs, spotlights, louvers, and balusters.
- Preview renders: `32–64` samples, adaptive `0.05`, OpenImageDenoise (`RGB_ALBEDO_NORMAL`).
- Final hero renders: `256–512` samples, adaptive `0.01`, OpenImageDenoise `ACCURATE`.
- Zero missing textures (`bpy.data.images`), zero orphan data-blocks before delivery.

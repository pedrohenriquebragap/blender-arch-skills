# CAD, BIM (IFC/DXF) & 1:1 Floor-Plan Import Guide

Use this guide when starting an architectural Blender scene from client CAD drawings, BIM models, or raster/vector floor plans.

---

## 1. BIM / IFC Import (Bonsai / BlenderBIM)
- For `.ifc` models, use the **Bonsai** (formerly BlenderBIM) add-on to preserve IFC classes (`IfcWall`, `IfcSlab`, `IfcDoor`, `IfcWindow`), real-world metric coordinates, and storey hierarchy.
- After import, check for large world-origin offsets (e.g., georeferenced UTM coordinates `> 10,000 m` cause floating-point viewport/Cycles jitter): recenter the site to `(0, 0, 0)` and record the offset in `SCENE_CONTEXT.md`.

## 2. DXF / SVG 2D Architectural Plans
- Enable Blender's **Import AutoCAD DXF** or **Scalable Vector Graphics (.svg)** importer.
- Verify the incoming unit scale immediately (`mm` or `cm` CAD files often import 100× or 1000× too large). Measure a known door opening (`0.80 m` or `0.90 m`) or column grid using `measure_distance`, scale the imported curves to exact `1:1` meters, and run `apply_transform` (`scale = (1, 1, 1)`).
- Move reference linework into `00_ENV` (e.g., `REF_Plan_GroundFloor`) and disable `hide_render = True` so it never appears in Cycles renders.

## 3. Calibrating Raster Floor Plans (PNG / PDF Export)
- Add an Image Empty (`bpy.ops.object.empty_image_add`) on `Z = -0.002 m` (slightly below `Z = 0` to prevent z-fighting with floor slabs).
- Draw a reference segment matching a known dimension on the drawing (e.g., a `4.00 m` wall or scale bar), compute `factor = target_meters / measured_meters`, scale the empty uniformly, and lock its transform (`lock_location`, `lock_rotation`, `lock_scale`).

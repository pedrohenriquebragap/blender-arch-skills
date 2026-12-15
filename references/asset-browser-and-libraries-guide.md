# Blender Asset Browser & Linked Libraries Guide

Reuse vetted architectural furniture, fixtures, and PBR materials across projects without duplicating data or bloating `.blend` files.

---

## 1. Marking Reusable Architectural Assets
- Before marking an asset (`obj.asset_mark()` / `mat.asset_mark()`), verify:
  - **Geometry & Detailing (`04_FURNITURE`):** Real ergonomic `1:1` metric proportions, legs/frames with real thickness and joinery, `1–3 mm` micro-bevels on rigid parts, and Subdivision + seams/organic cushion volume on upholstery (never rigid CG blocks).
  - **Transforms & Topology:** Applied scale `(1, 1, 1)`, bottom-center origin at base (`Z = 0` for floor furniture), outward normals, manifold meshes, and zero self-interpenetration.
  - **Materials & UVs:** Realistic fabric roughness (`0.75–0.92`) + Principled BSDF v2 `Sheen Weight`, aligned wood grain along structural members, and `colorspace_settings.name = 'Non-Color'` on all Roughness/Normal/Metallic maps.
  - **Metadata:** Clean semantic naming (`ASSET_Chair_Wishbone`, `MAT_Travertine_Honed`) and generated preview thumbnail (`obj.asset_generate_preview()`).
- Organize assets into Asset Catalogs (`Architecture/Doors`, `Furniture/Seating`, `Materials/Wood`, `Lighting/Pendants`) stored in `blender_assets.cats.txt`.

## 2. Link vs. Append (`bpy.data.libraries.load`)
- **Link (`link=True`):** Best for studio-wide hero furniture/vegetation libraries — updates propagate automatically and keep project `.blend` files lightweight. Use **Library Overrides** (`override_create`) when only transform or material tweaks are needed.
- **Append (`link=False`):** Best for client delivery snapshots or bespoke geometry that will be edited specifically for one project.
- Before final `/deliver` archiving, either pack external textures (`bpy.ops.file.pack_all()`) and localize linked data (`bpy.ops.object.make_local(type='ALL')`) on the frozen delivery `.blend`, or bundle the library folder alongside the archive.

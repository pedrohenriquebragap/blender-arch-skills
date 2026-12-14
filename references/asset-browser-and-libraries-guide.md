# Blender Asset Browser & Linked Libraries Guide

Reuse vetted architectural furniture, fixtures, and PBR materials across projects without duplicating data or bloating `.blend` files.

---

## 1. Marking Reusable Architectural Assets
- Before marking an asset (`obj.asset_mark()` / `mat.asset_mark()`), verify:
  - `1:1` metric dimensions, applied scale `(1, 1, 1)`, bottom-center origin (`Z = 0` for floor furniture), outward normals, and `Non-Color` data maps.
  - Clean semantic naming (`ASSET_Chair_Wishbone`, `MAT_Travertine_Honed`) and generated preview thumbnail (`obj.asset_generate_preview()`).
- Organize assets into Asset Catalogs (`Architecture/Doors`, `Furniture/Seating`, `Materials/Wood`, `Lighting/Pendants`) stored in `blender_assets.cats.txt`.

## 2. Link vs. Append (`bpy.data.libraries.load`)
- **Link (`link=True`):** Best for studio-wide hero furniture/vegetation libraries — updates propagate automatically and keep project `.blend` files lightweight. Use **Library Overrides** (`override_create`) when only transform or material tweaks are needed.
- **Append (`link=False`):** Best for client delivery snapshots or bespoke geometry that will be edited specifically for one project.
- Before final `/deliver` archiving, either pack external textures (`bpy.ops.file.pack_all()`) and localize linked data (`bpy.ops.object.make_local(type='ALL')`) on the frozen delivery `.blend`, or bundle the library folder alongside the archive.

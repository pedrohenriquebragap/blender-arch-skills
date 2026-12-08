# Blender MCP (`blender-copilot`) & Python (`bpy`) Authoritative Patterns

How to combine `blender-copilot` MCP tools with Python `bpy` / `bmesh` scripts cleanly, deterministically, and safely for professional architectural projects.

## 1. When to Use MCP Tools vs. Python `bpy` Scripts

| Task | Best Tool | Why |
|---|---|---|
| Inspect scene, hierarchy, stats | `get_scene_info`, `get_hierarchy`, `scene_stats`, `analyze_scene` | Instant structured telemetry |
| Visual verification | `viewport_set_view`, `viewport_set_shading`, `get_viewport_screenshot`, `render_still` | Ground-truth visual proof |
| Precision checks | `measure_dimensions`, `measure_distance`, `measure_overlap`, `mesh_quality_check` | Fast geometric verification |
| Parametric architecture (walls, rooms, stairs, millwork, bevels, UVs) | `execute_code` / `execute_script_headless` with modular `.py` files | 100% reproducible, versionable in Git, exact metric coordinates |
| PolyHaven / Sketchfab asset sourcing | `search_polyhaven_assets`, `download_polyhaven_asset`, `search_sketchfab_models` | Direct asset library integration |
| Quick lighting/camera tweaks & exports | `set_camera`, `set_world_hdri`, `set_sky_texture`, `io_export_gltf`, `io_export_fbx`, `io_export_usd` | Clean atomic operations |

## 2. Mandatory Scene Bootstrap (`bpy`)

Every architectural project begins with deterministic metric setup and canonical collections:

```python
import bpy

def init_arch_scene():
    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.scale_length = 1.0
    scene.unit_settings.length_unit = 'METERS'

    # AgX Color Management (Blender 4.x / 5.x)
    scene.view_settings.view_transform = 'AgX'
    try:
        scene.view_settings.look = 'AgX - Medium High Contrast'
    except TypeError:
        scene.view_settings.look = 'None'

    # Canonical architectural collections
    collections = [
        "00_ENV",
        "01_STRUCTURE",
        "02_ENVELOPE",
        "03_MILLWORK",
        "04_FURNITURE",
        "05_LIGHTING",
        "06_CAMERAS",
    ]
    for name in collections:
        if name not in bpy.data.collections:
            col = bpy.data.collections.new(name)
            scene.collection.children.link(col)
```

## 3. Idempotent Builder Pattern (Safe Re-Runs)

Never leave duplicate `.001` objects when iterating a builder script. Clear only the target collection or named prefix before rebuilding:

```python
def clear_collection(col_name: str):
    col = bpy.data.collections.get(col_name)
    if not col:
        return
    for obj in list(col.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
```

## 4. `bmesh` Over `bpy.ops` for Architecture

Prefer `bmesh` + data-API (`bpy.data.meshes.new`, `bpy.data.objects.new`) over `bpy.ops.mesh.*` whenever possible:
- **Zero context/poll errors** in headless mode (`blender -b`).
- **10–100x faster** when generating cabinets, slats, louvers, tiles, or framing.
- **Exact metric coordinates** with `scale = (1.0, 1.0, 1.0)` baked directly into vertices — no forgotten `apply_scale`.
- Always call `bmesh.ops.recalc_face_normals(bm, faces=bm.faces)` before `bm.to_mesh(mesh)`.

## 5. Linked Instancing for Repeated Architectural Assets

Never duplicate mesh data for chairs, spotlights, louvers, or balusters:

```python
def instance_object(template_obj, name: str, location, rotation=(0, 0, 0), col=None):
    inst = bpy.data.objects.new(name, template_obj.data)
    inst.location = location
    inst.rotation_euler = rotation
    (col or bpy.context.scene.collection).objects.link(inst)
    return inst
```

## 6. Blender 4.x / 5.x API Guardrails

- **Principled BSDF v2:** Use `"Specular IOR Level"` (not `"Specular"`), `"Subsurface Weight"`, `"Coat Weight"`, `"Sheen Weight"`, `"Transmission Weight"`, `"Emission Color"`, `"Emission Strength"`.
- **Auto Smooth:** Blender 4.1+ removed `mesh.use_auto_smooth`. Use smooth shading + `WeightedNormal` modifier + `Bevel` modifier (or `Smooth by Angle` modifier).
- **Cycles Device:** Check `scene.cycles.device = 'GPU'` with graceful fallback to `'CPU'` in headless environments.

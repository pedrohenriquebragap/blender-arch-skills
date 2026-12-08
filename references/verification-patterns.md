# Automated Blender Architectural Verification Patterns (`bpy` + MCP)

Reusable verification patterns to prove architectural accuracy programmatically — never rely on guesswork or "the script didn't crash."

## 1. World-Space Bounding Box Utility (`bpy`)

Always evaluate geometry in **world space** (accounting for transforms and modifiers via `depsgraph`):

```python
import bpy
from mathutils import Vector

def world_bbox(obj):
    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(depsgraph)
    corners = [eval_obj.matrix_world @ Vector(c) for c in eval_obj.bound_box]
    xs = [c.x for c in corners]
    ys = [c.y for c in corners]
    zs = [c.z for c in corners]
    return (
        Vector((min(xs), min(ys), min(zs))),
        Vector((max(xs), max(ys), max(zs))),
    )
```

## 2. Grounding Assertion (Zero Floating / Sunken Objects)

```python
def assert_grounded(obj_name: str, floor_z: float = 0.0, tol: float = 0.002):
    obj = bpy.data.objects[obj_name]
    bb_min, _ = world_bbox(obj)
    delta = abs(bb_min.z - floor_z)
    assert delta <= tol, f"{obj_name} not grounded: min_z={bb_min.z:.4f} vs floor_z={floor_z:.4f}"
```

## 3. Dimensional Tolerance Assertion

```python
def assert_dimensions(obj_name: str, expected_xyz, tol: float = 0.005):
    obj = bpy.data.objects[obj_name]
    bb_min, bb_max = world_bbox(obj)
    actual = bb_max - bb_min
    for axis, act, exp in zip("XYZ", actual, expected_xyz):
        if exp is not None:
            assert abs(act - exp) <= tol, (
                f"{obj_name} {axis} mismatch: actual={act:.4f}m expected={exp:.4f}m"
            )
```

## 4. Scene Hygiene Assertions

```python
def assert_scene_hygiene():
    scene = bpy.context.scene
    assert scene.unit_settings.system == 'METRIC', "Scene must use METRIC units"
    assert abs(scene.unit_settings.scale_length - 1.0) < 1e-6, "Scale length must be 1.0"
    assert scene.view_settings.view_transform == 'AgX', "Color management must use AgX"

    bad_scale = [
        o.name for o in bpy.data.objects
        if o.type == 'MESH' and any(abs(s - 1.0) > 1e-3 for s in o.scale)
    ]
    assert not bad_scale, f"Unapplied non-unit scale on: {bad_scale}"
```

## 5. The Prove-It Pattern for Geometry Bugs

When a visual or geometric bug is reported (e.g., "kitchen island overlaps the fridge door" or "dining chair floats above the rug"):
1. **Reproduce with a failing check** (`measure_overlap`, `measure_distance`, or a `bpy` assertion that fails right now).
2. **Fix the root cause** in the parametric `bpy` builder (not a one-off manual nudge that disappears on rebuild).
3. **Re-run the assertion** and confirm it passes.
4. **Capture a viewport screenshot** (`get_viewport_screenshot`) from a close-up camera proving the fix visually.

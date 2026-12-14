"""Automated Blender architectural QA: units, scale hygiene, non-manifold, and BVHTree overlaps."""

import sys
import bmesh
import bpy
from mathutils.bvhtree import BVHTree


def check_scene_standards() -> list[str]:
    issues: list[str] = []
    scene = bpy.context.scene

    if scene.unit_settings.system != "METRIC" or abs(scene.unit_settings.scale_length - 1.0) > 1e-6:
        issues.append(
            f"Units must be METRIC with scale_length=1.0 (got {scene.unit_settings.system}, {scene.unit_settings.scale_length})"
        )

    if scene.view_settings.view_transform != "AgX":
        issues.append(f"Color management should use AgX (got {scene.view_settings.view_transform})")

    for obj in scene.objects:
        if obj.type != "MESH":
            continue
        sx, sy, sz = obj.scale
        if any(abs(s - 1.0) > 1e-4 for s in (sx, sy, sz)):
            issues.append(f"Unapplied scale on {obj.name}: ({sx:.3f}, {sy:.3f}, {sz:.3f})")
        if sx < 0 or sy < 0 or sz < 0:
            issues.append(f"Negative scale on {obj.name}")

        bm = bmesh.new()
        bm.from_mesh(obj.data)
        non_manifold = sum(1 for e in bm.edges if not e.is_manifold and not e.is_boundary)
        loose_verts = sum(1 for v in bm.verts if not v.link_edges)
        bm.free()
        if non_manifold > 0 or loose_verts > 0:
            issues.append(f"Mesh hygiene on {obj.name}: non_manifold={non_manifold}, loose_verts={loose_verts}")

    return issues


def check_bvh_overlaps(collection_names=("03_MILLWORK", "04_FURNITURE")) -> list[str]:
    """True triangle-level BVHTree overlap screening (unlike AABB-only measure_overlap)."""
    depsgraph = bpy.context.evaluated_depsgraph_get()
    trees: list[tuple[str, BVHTree]] = []

    for col_name in collection_names:
        col = bpy.data.collections.get(col_name)
        if not col:
            continue
        for obj in col.objects:
            if obj.type == "MESH" and not obj.hide_viewport:
                trees.append((obj.name, BVHTree.FromObject(obj, depsgraph)))

    overlaps: list[str] = []
    for i in range(len(trees)):
        for j in range(i + 1, len(trees)):
            pairs = trees[i][1].overlap(trees[j][1])
            if pairs:
                overlaps.append(f"BVH overlap: {trees[i][0]} <-> {trees[j][0]} ({len(pairs)} face pairs)")
    return overlaps


def main() -> None:
    issues = check_scene_standards() + check_bvh_overlaps()
    if issues:
        print(f"VERIFY FAILED ({len(issues)} issue(s)):")
        for item in issues:
            print(f"  - {item}")
        sys.exit(1)
    print("VERIFY PASSED: units, AgX, transforms, mesh hygiene, and BVH checks clean.")


if __name__ == "__main__":
    main()

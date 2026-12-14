"""Deterministic entry point for rebuilding an architectural Blender scene from modular bpy scripts."""

import bpy
from coords import COLLECTIONS
from materials import make_architectural_glass, make_pbr_material


def ensure_scene_setup() -> None:
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0
    scene.unit_settings.length_unit = "METERS"
    scene.view_settings.view_transform = "AgX"

    # Blender 4.2-4.5 uses BLENDER_EEVEE_NEXT; Blender 5.0+ reverted to BLENDER_EEVEE.
    if scene.render.engine == "BLENDER_EEVEE_NEXT" and bpy.app.version >= (5, 0, 0):
        scene.render.engine = "BLENDER_EEVEE"

    for name in COLLECTIONS:
        if name not in bpy.data.collections:
            col = bpy.data.collections.new(name)
            scene.collection.children.link(col)


def build_base_materials() -> None:
    make_pbr_material("MAT_Plaster_OffWhite", base_color=(0.82, 0.80, 0.76, 1.0), roughness=0.78)
    make_pbr_material("MAT_Wood_OakWarm", base_color=(0.42, 0.28, 0.16, 1.0), roughness=0.38)
    make_architectural_glass("MAT_Glass_ArchClear")


def main() -> None:
    ensure_scene_setup()
    build_base_materials()
    # Add modular phase builders here: build_shell(), build_openings(), build_millwork(), build_cameras()
    print("build_all.py completed base setup.")


if __name__ == "__main__":
    main()

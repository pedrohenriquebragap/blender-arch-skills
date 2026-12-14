"""Blender 4.x/5.x Principled BSDF v2 material helpers with Non-Color texture safety."""

import bpy


def get_or_create_material(name: str) -> bpy.types.Material:
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    mat.use_nodes = True
    return mat


def make_pbr_material(
    name: str,
    base_color=(0.78, 0.76, 0.72, 1.0),
    roughness: float = 0.55,
    metallic: float = 0.0,
    specular_ior_level: float = 0.5,
    coat_weight: float = 0.0,
) -> bpy.types.Material:
    mat = get_or_create_material(name)
    nodes = mat.node_tree.nodes
    bsdf = next((n for n in nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        nodes.clear()
        bsdf = nodes.new("ShaderNodeBsdfPrincipled")
        out = nodes.new("ShaderNodeOutputMaterial")
        mat.node_tree.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Specular IOR Level"].default_value = specular_ior_level
    bsdf.inputs["Coat Weight"].default_value = coat_weight
    return mat


def load_image_texture(filepath: str, non_color: bool = False) -> bpy.types.Image:
    """Load an image and enforce Non-Color colorspace for roughness/normal/metallic maps."""
    img = bpy.data.images.load(filepath, check_existing=True)
    img.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    return img


def make_architectural_glass(name: str = "MAT_Glass_ArchClear", ior: float = 1.52) -> bpy.types.Material:
    """Cycles architectural glass with Light Path Is Shadow Ray -> Transparent BSDF bypass."""
    mat = get_or_create_material(name)
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    mix = nodes.new("ShaderNodeMixShader")
    lp = nodes.new("ShaderNodeLightPath")
    trans = nodes.new("ShaderNodeBsdfTransparent")
    glass = nodes.new("ShaderNodeBsdfPrincipled")
    glass.inputs["Base Color"].default_value = (0.98, 0.99, 1.0, 1.0)
    glass.inputs["Roughness"].default_value = 0.02
    glass.inputs["IOR"].default_value = ior
    glass.inputs["Transmission Weight"].default_value = 1.0

    links.new(lp.outputs["Is Shadow Ray"], mix.inputs["Fac"])
    links.new(glass.outputs["BSDF"], mix.inputs[1])
    links.new(trans.outputs["BSDF"], mix.inputs[2])
    links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat

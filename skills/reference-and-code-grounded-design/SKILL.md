---
name: reference-and-code-grounded-design
description: Grounds every architectural dimension, building-code clearance, material value, and Blender bpy API call in authoritative documentation (Blender API docs, Neufert, ABNT NBR codes, manufacturer specs) instead of guessing. Use whenever modeling real-world architectural elements or writing Blender 4.x/5.x bpy code.
---

# Reference & Code-Grounded Design

## Overview

Amateur 3D scenes betray themselves through two kinds of guesswork: **guessed dimensions** (a 1.15 m tall dining table, a 60 cm wide doorway, a 40 cm deep wardrobe) and **outdated `bpy` APIs** (Blender 2.8/3.x sockets like `Principled BSDF["Specular"]` or `mesh.use_auto_smooth` that crash in Blender 4.x/5.x). This skill grounds every number and API call in authoritative sources.

## When to Use

- Modeling any real-world architectural element, appliance, fixture, or stair.
- Writing Blender 4.x / 5.x `bpy`, `bmesh`, shader node, or Cycles/EEVEE configuration code.
- Specifying real-world PBR values (IOR, albedo, Kelvin color temperatures) or code clearances.

## Process

1. **Ground Architectural Dimensions Before Modeling:**
   - Consult `references/spatial-compliance-checklist.md` (Neufert, ABNT NBR 9050, NBR 15575, ISO 21542) for all standard heights, clearances, and structural thicknesses.
   - For specific real-world appliances or fixtures (e.g., 60 cm built-in oven, 90 cm French-door refrigerator, 70 cm induction cooktop, freestanding tub), use real manufacturer metric dimensions — never approximate.
2. **Ground PBR & Lighting Values in Physics:**
   - **IOR:** Glass `1.50–1.52`, Water `1.333`, Wood/Plaster/Concrete/Stone dielectric default `1.45–1.50`.
   - **Albedo (Linear/sRGB realism):** White plaster `0.75–0.85` sRGB (never `1.0`), Charcoal/Black anodized aluminum `0.03–0.06` (never `0.0`), Raw concrete `0.35–0.50`.
   - **Color Temperature:** Warm cove/pendant `2700–3000K`, neutral task light `3500–4000K`, daylight `5500–6500K`.
3. **Verify Blender `bpy` API Version & Sockets:**
   - Check the live Blender version via `get_scene_info` or `execute_code` (`bpy.app.version_string`).
   - Use Blender 4.x/5.x verified APIs (`references/blender-mcp-and-bpy-patterns.md`) or look up official Blender Python API docs (e.g., via Context7 / web docs) when using unfamiliar node types or modifiers.
4. **Record Sources:** Cite key code/standard references in `ARCH_SPEC.md` or inline comments (e.g., `# NBR 9050: min 0.80m clear door leaf`).

## Common Rationalizations

- *"A 70 cm tall kitchen counter looks okay in the viewport."* → Wrong ergonomic scale immediately destroys photorealism because human eyes intuitively sense scale cues.
- *"I remember the Principled BSDF socket is called `Subsurface`."* → In Blender 4.x+ it is `Subsurface Weight`. Verify the live socket names rather than guessing.

## Red Flags

- Any architectural element sized by eye instead of standard metric tables or manufacturer specs.
- Unverified `bpy` calls throwing `KeyError: 'bpy_prop_collection[key]: key "..." not found'` on shader nodes.
- Pure `1.0` white walls or `0.0` black metals causing unrealistic Cycles light bounce.

## Verification

- All key modeled dimensions trace to `ARCH_SPEC.md`, `references/spatial-compliance-checklist.md`, or cited real-world specs.
- Zero deprecated Blender 3.x API errors when running scripts on the target Blender version.

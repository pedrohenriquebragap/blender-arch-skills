---
name: interior-and-facade-composition
description: Builds production-quality architectural interiors, facades, millwork detailing, moldings, reveals, glazing mullions, and realistic staging in Blender. Use when modeling hero architectural spaces so they look like real constructed architecture rather than bare CG primitives.
---

# Interior & Facade Composition

## Overview

The difference between an amateur 3D box and an ArchDaily-worthy architectural visualization is **tectonic detailing** — the small 2 mm to 15 cm junctions where materials meet in real construction. This skill encodes the exact architectural details that elevate Blender interiors and facades to studio quality.

## When to Use

- Modeling interior walls, ceilings, floors, kitchens, bathrooms, bedrooms, living rooms, or staircases.
- Designing exterior facades, brise-soleils, curtain walls, balconies, and landscaping transitions.
- Replacing placeholder blockouts with production-grade architectural geometry.

## Process

1. **Resolve Every Architectural Junction (Anti-CG-Box Mandate):**
   - **Floor-to-Wall:** Add real baseboards/skirting (`0.07–0.15 m` high × `0.012–0.018 m` thick, or recessed negative reveal `0.015 × 0.015 m`) with mitered corners — never raw wall-meets-floor 90° edges.
   - **Wall-to-Ceiling:** Add gypsum drop ceiling with shadow gap (*tabica*, `0.015–0.025 m` perimeter recess) or clean architectural cornice, plus recessed cove/curtain pockets (`0.15–0.20 m` deep) where curtains hang.
   - **Openings (Doors & Windows):** Always model full door jambs/frames, casing trim (`0.05–0.07 m`), door leaf recessed properly with `2–3 mm` reveal, lever handle at `1.00–1.05 m`, and window mullions, transoms, weather seals, exterior stone/metal sills with drip edge, and double-pane glazing thickness.
   - **Millwork & Cabinetry:** Separate carcass, recessed toe-kick (`0.10–0.12 m` H × `0.06–0.08 m` D), individual door/drawer fronts with `2–3 mm` dark shadow reveals between panels, countertop overhang (`0.02 m` front, `0.25–0.30 m` seating), undermount/topmount sink cutout, and realistic faucet/hardware.
   - **Micro-Bevels:** Apply subtle chamfers (`0.001–0.003 m` metal/millwork/stone, `0.002–0.005 m` plaster/concrete, 2–3 segments + `WeightedNormal`) so every edge catches realistic specular light.
2. **Facade Tectonics (Exteriors):**
   - Model structural reveals, expansion joints, parapet copings/flashings (`0.05 m` overhang), balcony slab drip edges, glass/metal guardrails (`>= 1.05–1.10 m`), brise-soleil louvers, and grounded site/paving transitions.
3. **Loose Furniture (`04_FURNITURE`) Quality & Detailing:**
   - **Modeling & Proportions:** Use real ergonomic dimensions (dining/desk seat `0.45 m`, lounge seat `0.40–0.44 m`, dining table `0.74–0.76 m`, coffee table `0.35–0.45 m`, bed top `0.50–0.60 m`). Model legs, aprons, armrests, and frames with real structural thickness and clean joinery plus `1–3 mm` micro-bevels on rigid wood/metal/stone parts. Give sofas, upholstered chairs, and cushions Subdivision Surface smoothing, subtle seams/piping, and gentle organic volume/creasing — never rigid boxy CG primitives.
   - **Materials & UVs:** Set fabrics to realistic matte roughness (`0.75–0.92`) with Principled BSDF v2 sheen (`Sheen Weight` `0.3–0.7`, `Sheen Roughness` `0.4–0.6`); align wood grain along each leg, rail, and tabletop; enforce `colorspace_settings.name = 'Non-Color'` on all Roughness, Normal, Bump, and Metallic maps.
   - **Verification & Staging:** Place object origin at base (`Z = 0`), apply scale `(1, 1, 1)`, verify zero floating or interpenetration against floors/rugs/walls, anchor zones with rugs (`0.01–0.02 m` thick), and add subtle organic placement/rotation variation (`2°–8°`) on chairs, cushions, and decor.
4. **Editorial Fixtures & Material Honesty:**
   - Hang curtains from ceiling pockets down to `0.005–0.01 m` above the floor; include realistic switches (`1.10 m`) and outlets (`0.30 m` / `1.15 m`) on visible hero walls.
   - Align wood grain along the long dimension of beams, stiles, cabinet doors, and floor planks.
5. **Verify Visually:** Inspect close-up viewport screenshots of junctions, furniture feet/cushions, and hero eye-level cameras (`viewport-and-render-inspection`).

## Common Rationalizations

- *"Baseboards and 2 mm cabinet gaps won't be visible in the wide shot."* → Even when subtle, shadow lines at reveals and bevel specular highlights are the exact subconscious cues that make a wide shot read as photorealistic.
- *"I'll just paint a wood texture onto a single giant cube for the kitchen cabinets."* → A single cube without door reveals, toe-kick, and countertop overhang immediately reads as low-effort CG.

## Red Flags

- Razor-sharp 90° un-beveled walls, counters, or cabinetry.
- Windows modeled as a bare hole with a single zero-thickness plane (no frame, sill, or mullion).
- Curtains floating on walls without a rod or ceiling pocket, sofas/cushions modeled as rigid un-subdivided cubes, or chairs aligned in rigid robotic rows.

## Verification

- Close-up viewport screenshots confirm bevels, baseboards/shadow gaps, window mullions, `2–3 mm` millwork reveals, and organic subdivided upholstery/joinery on `04_FURNITURE`.
- All hero and `04_FURNITURE` objects have base origin (`Z = 0`), applied scale `(1, 1, 1)`, zero floating/clipping, and realistic PBR shaders (`Non-Color` data maps, fabric sheen, aligned wood grain).

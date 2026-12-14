---
name: adversarial-design-review
description: Subjects non-trivial architectural layouts, structural logic, proportions, and bpy modeling strategies to a fresh-context adversarial critique before committing to expensive detailing or final renders. Use when correctness matters, before locking a floor plan, or before high-sample final rendering.
---

# Adversarial Design Review

## Overview

When you spend 30 minutes building a room or writing a complex `bpy` script, confirmation bias blinds you to obvious flaws: an awkward circulation bottleneck, an unbuildable cantilever, a window facing a blank wall, or a flat lighting setup. This skill forces a **fresh-context adversarial critique** before you invest hours in detailing or rendering.

## When to Use

- After `ARCH_SPEC.md` is drafted and before Phase 1 structural modeling begins.
- After Phase 1–2 (structural shell + openings) clay pass, before committing to millwork and furniture.
- After Phase 6 (lighting + cameras) preview, before launching expensive high-resolution Cycles finals.
- Whenever a design involves complex stairs, cantilevers, custom joinery, or tight clearances.

## Process

1. **Strip Away Author Rationalizations:** Present only the objective artifacts — `ARCH_SPEC.md`, top-down plan cutaway screenshot, eye-level clay/preview screenshots, and `scene_stats` — without defending your choices.
2. **Interrogate Five Adversarial Questions:**
   - **Constructability:** *If a contractor tried to build this tomorrow, what would fail or collapse?* (Wall thicknesses, slab continuity, window lintels, plumbing chases, door swings.)
   - **Human Use:** *Walk through this space at 1.75 m eye height carrying groceries or using a wheelchair — where do you bump, squeeze, or feel cramped?*
   - **Proportions & Rhythm:** *Do ceiling heights, door/window ratios, island overhangs, and furniture scales feel harmonious, or awkward and stretched?*
   - **Visual Honesty (Anti-CG-Slop):** *What single detail immediately screams "3D render" instead of "photograph"?* (Missing shadow gaps, razor edges, sterile emptiness, uniform lighting.)
   - **Script Fragility:** *If a client asks to widen the living room by 40 cm tomorrow, does the `bpy` script adapt cleanly or shatter?*
3. **Optional Fresh Subagent Critique:** Delegate to `archviz-art-director`, `spatial-compliance-auditor`, or `structural-integrity-auditor` in a fresh context so it has zero sunk-cost bias.
4. **Resolve or Explicitly Accept:** Fix every high-impact flaw before advancing to the next phase.

## Common Rationalizations

- *"The layout is already modeled, let's just move on to materials."* → Polishing a flawed layout or bad proportions with 4K textures still produces an amateur project.

## Red Flags

- Advancing from shell to final staging without a single critical review of the clay pass.
- Defending an awkward dimension (*"the user probably won't notice the 62 cm corridor"*) instead of fixing it.

## Verification

- At least one documented adversarial critique completed at the clay-shell milestone and pre-render milestone.
- All Critical constructability, clearance, and proportion flaws resolved before final rendering.

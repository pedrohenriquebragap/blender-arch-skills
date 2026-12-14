---
name: client-brief-interview
description: Extracts the real architectural program, spatial intent, aesthetic references, and technical constraints through a focused one-question-at-a-time briefing interview. Use when a Blender architectural request is underspecified, before writing ARCH_SPEC.md, or when the user asks to clarify or stress-test their project vision.
---

# Client Brief Interview

## Overview

Great architecture begins with a clear program. Amateur 3D scenes fail not because of Blender tools, but because of unasked questions: missing room dimensions, undefined ceiling height, vague lighting mood, or conflicting style cues. This skill runs a crisp, one-question-at-a-time architectural interview until ~95% clarity is reached before any spec or geometry is created.

## When to Use

- The user gives an open-ended request (e.g., *"model a modern kitchen"*, *"build a two-story house in Blender"*, *"design a luxury master suite"*).
- Key architectural parameters (dimensions, site/orientation, style, mood, deliverables) are missing.
- The user explicitly asks to be interviewed or to stress-test their architectural idea.

## Process

1. **Audit What Is Already Known:** Extract any explicit dimensions, styles, or files already provided. Never re-ask what the user already stated.
2. **Ask One High-Leverage Question at a Time** (or a tight grouped choice set), prioritizing in architectural dependency order:
   - **Typology & Program:** What space(s) are we designing, who uses them, and what functional zones must coexist?
   - **Envelope & Dimensions:** Exact footprint (`L × W`), ceiling height, floor levels, existing openings/windows, or are we proposing standard dimensions?
   - **Architectural Style & Material Palette:** Reference language (e.g., contemporary Brazilian concrete + freijó wood + travertine, minimalist Japandi, industrial loft), key hero finishes.
   - **Lighting Mood & Context:** Daylight (solar orientation), golden hour, overcast editorial, or dusk/night with warm architectural lighting? Interior-only or exterior context visible through windows?
   - **Standards & Deliverables:** Ergonomic/code baseline (ABNT NBR 9050, Neufert), target render engine (Cycles AgX vs. EEVEE Next), required outputs (hero camera stills, floor plan cutaway, clay proofs, glTF/FBX/USD).
3. **Offer Concrete Studio Recommendations:** When the user is unsure, propose a realistic architectural default (with exact metric numbers) so they can confirm or adjust quickly.
4. **Synthesize the Brief Summary:** Present a concise 1-screen Program Summary and confirm before invoking `arch-spec-driven-design`.

## Common Rationalizations

- *"I'll just pick arbitrary room dimensions and adjust later."* → Changing room dimensions after millwork, lighting, and cameras are built causes cascading rework.
- *"Asking questions slows things down."* → 2 minutes of briefing prevents 40 minutes of remodeling the wrong layout.

## Red Flags

- Jumping straight into Blender `execute_code` on a vague prompt like *"make a nice living room"*.
- Asking 10 unfocused questions in a wall of text instead of structured, high-leverage architectural decisions.
- Guessing client-specific constraints (e.g., existing apartment floor plan dimensions) without asking.

## Verification

- Program, metric envelope, ceiling height, material/style direction, lighting mood, and final deliverables are explicitly confirmed by the user.
- Ready to hand off directly into `arch-spec-driven-design` (`ARCH_SPEC.md`).

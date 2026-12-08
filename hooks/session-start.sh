#!/bin/bash
# blender-arch-skills session start hook
# Injects the using-blender-arch-skills meta-skill into a new session on hosts
# without native skill routing.
#
# Output envelope:
#   {"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": "..."}}

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SKILLS_DIR="$(dirname "$SCRIPT_DIR")/skills"
META_SKILL="$SKILLS_DIR/using-blender-arch-skills/SKILL.md"

if ! command -v jq >/dev/null 2>&1; then
  echo '{"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": "blender-arch-skills: jq is required for the session-start hook but was not found on PATH. Skills remain available individually."}}'
  exit 0
fi

if [ -f "$META_SKILL" ]; then
  CONTENT=$(cat "$META_SKILL")
  jq -cn \
    --arg context "blender-arch-skills loaded. Follow the architectural skill router and verify every Blender modeling step visually and geometrically.

$CONTENT" \
    '{hookSpecificOutput: {hookEventName: "SessionStart", additionalContext: $context}}'
else
  echo '{"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": "blender-arch-skills: using-blender-arch-skills meta-skill not found. Skills may still be available individually."}}'
fi

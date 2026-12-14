# blender-arch-skills session start hook (Windows PowerShell)
# Injects using-blender-arch-skills on hosts without native skill routing.
# Not required on Antigravity (which natively routes skills and loads rules/AGENTS.md).

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $ScriptDir
$MetaSkill = Join-Path $RepoRoot "skills\using-blender-arch-skills\SKILL.md"

if (Test-Path -LiteralPath $MetaSkill) {
    $Content = Get-Content -LiteralPath $MetaSkill -Raw -Encoding UTF8
    $Context = "blender-arch-skills loaded. Enforce SI metric 1:1 scale, AgX, and visual/geometric verification.`n`n$Content"
    $Payload = @{
        hookSpecificOutput = @{
            hookEventName     = "SessionStart"
            additionalContext = $Context
        }
    }
    $Payload | ConvertTo-Json -Compress -Depth 4
} else {
    $Payload = @{
        hookSpecificOutput = @{
            hookEventName     = "SessionStart"
            additionalContext = "blender-arch-skills: using-blender-arch-skills router skill not found."
        }
    }
    $Payload | ConvertTo-Json -Compress -Depth 4
}

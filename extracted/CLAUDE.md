# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

**Impeccable** is a universal AI skill pack (v2.1.1) for frontend design quality. It ships the same set of design skills for every major AI coding tool: Claude Code (`.claude/`), Cursor (`.cursor/`), Gemini CLI (`.gemini/`), Codex CLI (`.codex/`), VS Code Copilot/Antigravity (`.agents/`), Kiro (`.kiro/`), OpenCode (`.opencode/`), Pi (`.pi/`), Trae International (`.trae/`), and Trae China (`.trae-cn/`).

All harness directories contain identical skill content — they are parallel copies, not symlinks.

## Installation

Copy the relevant harness folder(s) into your project root:

```bash
# For Claude Code
cp -r .claude /path/to/your-project/.claude

# For all tools at once (global)
cp -r .claude ~/.claude
```

## Maintenance

After updating, run the cleanup script once from the project root to remove deprecated skill files:

```bash
node .claude/skills/impeccable/scripts/cleanup-deprecated.mjs
```

The script is a no-op when nothing needs cleaning. It removes skills renamed or merged in v2.0–v2.1: `frontend-design`, `teach-impeccable`, `arrange`, `normalize`, `onboard`, `extract`.

## Skill Architecture

Skills live at `{harness}/skills/{skill-name}/SKILL.md`. Each `SKILL.md` has YAML frontmatter (`name`, `description`, `version`, `user-invocable`, `argument-hint`) followed by the instruction body.

### Skill Dependency Chain

All design skills have a **mandatory preparation step**: they invoke `/impeccable` first to load shared design principles, anti-pattern rules, and the Context Gathering Protocol. Skills will refuse to proceed without confirmed design context.

Design context is gathered via `/impeccable teach` and written to `.impeccable.md` at the project root. If `.impeccable.md` exists and is populated, all skills skip the teach step automatically.

### Available Skills

| Skill | Purpose |
|---|---|
| `/impeccable [craft\|teach\|extract]` | Core skill. Design direction, anti-pattern rules, font/color/spacing system. Entry point for all design work. |
| `/impeccable teach` | One-time setup: scans codebase, asks UX questions, writes `.impeccable.md` |
| `/impeccable craft` | Shape-first build flow (see `reference/craft.md`) |
| `/impeccable extract` | Pull reusable components/tokens into a design system |
| `/critique [target]` | Full UX review: Nielsen heuristics scoring, persona testing, automated anti-pattern detection via `npx impeccable --json` |
| `/audit [area]` | Technical quality check: accessibility (WCAG), performance, theming, responsive design, anti-patterns. Scored 0-20. |
| `/polish [target]` | Final quality pass before shipping: alignment, spacing, typography, states, copy, code cleanliness |
| `/adapt [target] [context]` | Adapt designs across screen sizes / devices / platforms |
| `/overdrive [target]` | Technically ambitious implementations: WebGL, scroll-driven animations, spring physics, virtual scrolling |
| `/animate [target]` | Motion and transitions |
| `/colorize [target]` | Color and theming |
| `/typeset [target]` | Typography refinement |
| `/layout [target]` | Grid, spacing, composition |
| `/shape [target]` | Component shape and visual structure |
| `/bolder [target]` | Push design to be more visually distinctive |
| `/quieter [target]` | Reduce visual noise, increase restraint |
| `/clarify [target]` | Improve information hierarchy and legibility |
| `/distill [target]` | Strip to essentials |
| `/harden [target]` | Accessibility and robustness hardening |
| `/delight [target]` | Add personality and micro-moments |
| `/optimize [target]` | Performance optimization |

### Reference Documents

`impeccable/reference/` contains detailed guidance loaded on-demand by individual skills:
- `craft.md` — shape-then-build flow
- `extract.md` — design system extraction
- `typography.md` — OpenType features, web font loading, type scales
- `color-and-contrast.md` — OKLCH palette construction, accessibility
- `spatial-design.md` — grids, container queries, optical adjustments
- `motion-design.md` — timing, easing, reduced motion
- `interaction-design.md` — forms, focus, loading patterns
- `responsive-design.md` — mobile-first, fluid design, container queries
- `ux-writing.md` — labels, errors, empty states

`critique/reference/` contains:
- `cognitive-load.md` — 8-item checklist
- `heuristics-scoring.md` — Nielsen's 10 heuristics scoring rubric
- `personas.md` — user persona selection table

## Key Design Rules Enforced Across All Skills

**Absolute bans** (hardcoded, never acceptable):
- `border-left`/`border-right` > 1px as colored accent stripes on cards or callouts
- Gradient text (`background-clip: text` + gradient)

**Color**: Always OKLCH, never HSL. Tint neutrals toward brand hue. No pure black or white. No AI palette (cyan-on-dark, purple-to-blue gradients, neon on dark).

**Typography**: Font selection uses a deliberate rejection procedure — the fonts in the `reflex_fonts_to_reject` list in `impeccable/SKILL.md` are banned across all projects to prevent monoculture.

**Spacing**: 4pt scale (`4, 8, 12, 16, 24, 32, 48, 64, 96`), semantic token names (`--space-sm`), `gap` over margins.

## Automated Detection

`npx impeccable --json [target]` runs deterministic detection of 25 specific design anti-patterns (exit 0 = clean, exit 2 = findings). Used internally by `/critique`. Requires Node.js. Accepts HTML/JSX/TSX/Vue/Svelte files or directories; skip CSS-only files.

```bash
npx impeccable --json src/          # scan a directory
npx impeccable --json --fast src/   # regex-only for large codebases (200+ files)
```

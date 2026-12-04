# FrankenSpec — Project Steering

## Coding Rules

- Write clean, readable code. No magic numbers without a comment.
- Functions do one thing. Names say what they do.
- No dead code. Remove it; don't comment it out.
- Errors surface to the user in plain language.
- No `console.log` left in production paths.
- Validate all user input before processing.
- Keep CSS, JS, and HTML in separate files.

## Honest Feature Reporting

- Only claim a feature works if it is tested end-to-end.
- If something is stubbed or placeholder, say so in a comment and in the README.
- Do not hide broken behaviour behind a loading spinner.
- Progress bars reflect real state, not fake animation.

## Dark Frankenstein UI Guidelines

**Palette**
- Background: `#0a0a0f` (midnight black)
- Surface: `#111118` (dark panel)
- Border: `#1e1e2e`
- Primary accent: `#39ff14` (neon green — Frankenstein's spark)
- Secondary accent: `#9b59b6` (electric purple — monster's aura)
- Danger/warning: `#e74c3c`
- Text primary: `#e8e8f0`
- Text muted: `#6c6c8a`

**Typography**
- Headings: `'Creepster'` or `'Special Elite'` (Google Fonts), fallback `serif`
- Body: `'Share Tech Mono'` or `monospace`
- Code: monospace, neon green tint

**Motion**
- Subtle flicker on accent elements (opacity keyframe, 2–4s, reduced-motion off)
- No gratuitous animation; every motion carries meaning
- Respect `prefers-reduced-motion`

**Components**
- Buttons: dark surface, neon green border, glow on hover
- Textareas: dark background, purple border focus
- Checklist items: custom checkbox with green checkmark glow
- Progress bar: neon green fill on dark track, bolt emoji label

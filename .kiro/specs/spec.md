# FrankenSpec — Specification

## Summary

**FrankenSpec** is a local single-page web app that converts rough, messy notes into a structured project spec with four sections: Summary, Core Scope, Edge Cases, and an interactive Actionable Checklist.

The user pastes chaotic notes, clicks Generate, and receives a clean spec ready for a team.

Built for Kiroween 2026 (Frankenstein category). Dark spooky UI with neon green and purple accents. No backend, no build step — works offline.

## Core Scope

**Input**
- Large textarea for rough notes (left panel).
- "Load Sample Idea" button prefills example text.
- "Generate Spec" button runs client-side logic to parse and structure the notes.

**Output** (right panel)
- **Project Summary**: 2–3 sentences distilling the idea.
- **Core Scope**: Bulleted list of main features or requirements.
- **Edge Cases**: Bulleted list of tricky scenarios, corner cases, and what-ifs.
- **Actionable Checklist**: Interactive checkboxes with live progress bar showing completion percentage.

**Persistence**
- Auto-save checklist state to `localStorage`.
- Restore on page reload.

**Export**
- "Copy Markdown" button copies the entire spec to clipboard.
- "Download .md" button downloads a `.md` file with the spec.

**UI**
- Dark Frankenstein theme: midnight background, neon green/purple accents, spooky fonts.
- Two-panel responsive layout (stacked on mobile).
- Subtle flicker on accent elements (respects `prefers-reduced-motion`).

## Edge Cases

- **Empty input**: Show error message "No notes to process" (neon red text).
- **Very long input** (>10,000 characters): Warn user, still process but cap output.
- **No localStorage**: App still works; checklist state not saved.
- **Clipboard API unavailable**: Fallback to `textarea` select + `document.execCommand('copy')`.
- **Mobile/small screen**: Panels stack vertically; buttons remain tappable (min 44px touch target).
- **Reduced motion**: Disable flicker animation.
- **Sample data**: One hardcoded example for "Load Sample Idea" button.

## Actionable Checklist

This spec itself is the deliverable. The interactive checklist is a feature of the app, not a meta-checklist for building it.

**Build tasks** (not part of the app):
- [ ] `.kiro/steering/project-steering.md` created
- [ ] `.kiro/specs/spec.md` created
- [ ] `.kiro/hooks/verify-kiro.sh` created and executable
- [ ] `.gitignore` created (excludes `node_modules`, `.DS_Store`, but NOT `.kiro`)
- [ ] `index.html` with two-panel layout, spooky Frankenstein UI
- [ ] `style.css` with dark palette, neon accents, responsive design
- [ ] `app.js` with generate logic, localStorage persistence, copy/download
- [ ] `README.md` with setup and usage instructions
- [ ] Manual test: load sample, generate spec, check checkboxes, reload page (state persists), copy markdown, download file

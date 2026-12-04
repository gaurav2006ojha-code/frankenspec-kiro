# FrankenSpec ⚡

**Transform messy notes into a structured project spec.**

A local single-page web app built for **Kiroween 2026** (Frankenstein category).

## Features

- **Input**: Paste rough, chaotic project notes
- **Output**: Clean spec with four sections:
  - **Project Summary** (distilled overview)
  - **Core Scope** (main features and requirements)
  - **Edge Cases** (tricky scenarios and corner cases)
  - **Actionable Checklist** (interactive tasks with live progress bar)
- **Persistence**: Checklist state auto-saved to `localStorage`
- **Export**: Copy spec as Markdown or download `.md` file
- **UI**: Dark Frankenstein theme with neon green/purple accents, spooky fonts, subtle flicker animation

## Setup

**No build step required.** Works offline.

1. Clone or download this repository
2. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge)

That's it.

## Usage

1. **Paste notes** into the left panel textarea, or click **Load Sample Idea**
2. Click **⚡ Generate Spec**
3. Review the generated spec in the right panel
4. **Check off tasks** in the Actionable Checklist — progress saves automatically
5. **Copy Markdown** to clipboard or **Download .md** file

## Project Structure

```
frankenspec-kiro/
├── .kiro/
│   ├── steering/
│   │   └── project-steering.md   # Coding rules and UI guidelines
│   ├── specs/
│   │   └── spec.md                # Full project specification
│   └── hooks/
│       └── verify-kiro.sh         # Hook to verify .kiro and LICENSE exist
├── index.html                     # Main HTML structure
├── style.css                      # Dark Frankenstein UI styles
├── app.js                         # Spec generation logic, localStorage, export
├── .gitignore                     # Git ignore rules (excludes node_modules, NOT .kiro)
├── LICENSE                        # Project license
└── README.md                      # This file
```

## Design Guidelines

See `.kiro/steering/project-steering.md` for full details:

- **Palette**: Midnight black background, neon green/purple accents
- **Typography**: Creepster headings, Share Tech Mono body
- **Motion**: Subtle flicker on accent elements (respects `prefers-reduced-motion`)
- **Accessibility**: Responsive layout, 44px touch targets, reduced-motion support

## Edge Cases Handled

- Empty input → error message
- Very long input (>10,000 chars) → warning, still processes
- No localStorage → app works, state not saved
- Clipboard API unavailable → fallback to `execCommand`
- Mobile/small screens → panels stack vertically
- Reduced motion preference → animations disabled

## License

MIT (or your chosen license)

## Kiroween 2026

Category: **Frankenstein**  
Theme: Bring chaotic pieces to life ⚡

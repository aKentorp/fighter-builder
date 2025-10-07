# Encounter 28 Fighter Builder

A modular web-based roster builder for the fan-made **Encounter 28** ruleset. The interface mirrors the steps from the rulebook: build a statline, assign weapons and equipment, add psychic powers, abilities, feats and get an instant point summary.

## Features
- Modular structure – every major section (statline, weapons, equipment, psyker, abilities, feats, summary) lives in its own HTML/JS pair so you can extend or reorder modules easily.
- Automatic point tracking for stats, weapons, equipment (including percentage-based gear), psyker upgrades and fighter abilities.
- Full data entry for the Encounter 28 weapon lists, equipment, psychic powers, abilities and feats.
- Export-ready summary with copy-to-clipboard support for quick roster sharing.

## Local development
1. Open `index.html` in any modern browser. No build step is required; everything runs using native ES modules.
2. Update the module data files in `modules/` to tweak points or add new options. Because each module controls its own HTML and logic, you can freely swap modules in/out.

## Embedding on Blogger or another site
1. Upload the contents of this repository (keeping the directory structure intact) to a static host (GitHub Pages, Netlify, your own server, etc.).
2. On your Blogger page, add an HTML/JavaScript gadget and include the builder using a module script tag:
   ```html
   <link rel="stylesheet" href="https://your-host.example/encounter28/css/styles.css">
   <div id="encounter28-builder"></div>
   <script type="module" src="https://your-host.example/encounter28/js/main.js"></script>
   ```
   The script will look for a container with the `encounter28-builder` id; if you omit it the builder creates its own layout.
3. Because all logic is client-side and uses native ES modules, no additional tooling is required.

## Folder structure
```
css/                 – global styling
js/main.js           – entry point that wires modules together
modules/
  statline/          – stat builder UI and cost logic
  weapons/           – weapon data & selection UI
  equipment/         – equipment list with dynamic pricing
  psyker/            – psyker type & powers
  abilities/         – leader/fighter abilities
  feats/             – team feat selector
  summary/           – point totals & export copy
```

Feel free to duplicate an existing module folder if you want to add new sections – just import it in `js/main.js` and append it to the `modules` array.

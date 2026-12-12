<img src=".github/project-cover.svg" width="100%" alt="Motion Playbook · Study motion patterns and trace them to source code.">

[Live guide](https://knackhound.online/playbook) · [Registry](src/registry.ts) · [Renderers](dist/lab/recipes/)

[Explore the interactive guide](https://knackhound.online/playbook) · [Component registry](src/registry.ts)

The field guide preserves its original 165 IDs, category anchors, variations and shortlist. Open **Component library** to browse all 346 entries, including 77 video classifications, 63 dithercn examples and 41 original studies of free Oversight sections. Related classifications share a renderer. The documentation panel identifies the reference and implementation for each entry.

## Run and build

Serve the checked-in `dist/` directory with a static server. For example, run `python3 -m http.server 8000 --directory dist` and open `http://localhost:8000/`. To regenerate assets, use Node 22 or newer:

```sh
npm ci
npm run check
npm run lint
npm run build
```

## Component sources

- `src/*-catalog.json` holds the source mappings, descriptions and links. `src/registry.ts` defines the common contract. The build combines these records with the original catalog.
- `dist/reference.js`, `dist/studies.js`, `dist/playbook.js` and `dist/studios.js` power the original field guide.
- `dist/lab/recipes/` contains original motion renderers and section implementations. The video timings identify scenes within the supplied recordings. Artwork, timing parameters and interactions are Playbook reconstructions.
- `src/components/dithercn/`, `src/lib/dither/` and `src/examples/` contain the MIT-licensed components, engine and adapted examples. Tailwind styles and bundled React stay inside the isolated preview.
- `dist/lab/documents.js` constructs the runnable HTML used for preview, clipboard and export. The archive includes the selected settings, source files, standalone HTML and credits.
- `scripts/verify-browser.html` tests every entry and variation as an independent document. To run locally, copy it into the served directory and open it there.

The microphone example provides a generated pulse as an alternative input. Contact drafts, studio reservations and scripted character replies run locally. The four toolkit entries illustrate the underlying browser technique.

## Credits

See `src/LICENSE-dithercn.txt`, `dist/assets/credits.txt` and `dist/lab/vendor/notices.txt`. Each Oversight entry links to its public inspiration page and uses independent Playbook code and artwork.

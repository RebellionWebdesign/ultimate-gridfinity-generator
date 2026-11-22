# ADR digest: what each decision means for a change

One paragraph per ADR with the rules a change must keep. The ADRs in `docs/adr/` are the full record.

**ADR-0001, geometry kernel.** Manifold WASM (`manifold-3d`, Apache-2.0) runs in a Web Worker; the UI thread never computes geometry. Text goes through opentype.js, SVG through path-to-polygon conversion, then extrusion. Do not add OpenSCAD WASM (GPL), OpenCascade (LGPL, large) or brepkit (AGPL from 3.0.0) without a new ADR that the owner accepts. No STEP export for now. Keep geometry testable against the reference `.scad`.

**ADR-0002, platform.** Static PWA, HTTPS only, everything computed in the browser, nothing about the user's models stored on a server. Saving files uses `<a download>`; `showSaveFilePicker` may only be an addition because Firefox and Safari lack it. Svelte for the UI, three.js for the preview. No Electron, Tauri or Neutralinojs work.

**ADR-0003, export and storage.** Export is STL (own binary writer) and 3MF. In the 3MF, plate, lip, text and symbol are separate parts of one object (ADR-0008) with colour and must never be merged. Saved models are JSON with a schema version; a schema change needs a version bump and a migration.

**ADR-0005, loading manifold.wasm.** The worker imports `manifold-3d/manifold.wasm?url` and passes it to `Module({ locateFile })`. Geometry code takes the kernel as an argument (testable in Node without a worker) and frees native objects through a `Scope`. The service worker must precache the hashed `.wasm`.

**ADR-0006, oracle tolerance.** The TypeScript lid is compared with the reference script through a committed fixture (`src/geometry/oracle.json`, made by `tools/oracle/` with `openscad-wasm` kept outside the repository). Tolerance: 0.001 mm per axis, 0.01 % volume. Changing geometry or the script means regenerating the fixture and reviewing the diff. Text is not compared (different fonts).

**ADR-0007, PWA plugin.** `vite-plugin-pwa` (generateSW, autoUpdate) with `workbox-build`, dev dependencies only; `base: "./"`; precache must include wasm, fonts and json (checked offline). A new runtime asset type needs its extension in `workbox.globPatterns`.

**ADR-0008, 3MF layout.** A plain 3MF Core file (no Bambu or other vendor files, no `BambuStudio:` tag): one object of component parts, each with its colour in an `m:colorgroup` (Bambu Studio ignores `basematerials`). Bambu Studio 02.08.02.61 shows an "invalid config" notice for every 3MF without its project config; it is harmless. Never write a project config that overrides the user's presets. Re-test in a slicer after changing the writer. Update of 22 November 2026: Bambu applies the plates of a file only with a project config, so a set is laid on ONE plate (side by side, gap 5 mm, group centred; `packPieces`), more plates only when a piece fills one; colours reach Bambu's colour dialog as written, the user maps them to filaments.

**ADR-0009, sets.** A set is its own saved record: one baseplate plus a list of bins, each with its own id, label, lid and place (row, column, 0 or 90 degrees); label and lid follow the size of their bin. A bin must lie inside the grid and not overlap another; when the plate is full, no bin is added and a warning shows, the plate never grows. The assembly view is read only. Export is the user's choice: as a set (one 3MF, every part its own object; STL as a ZIP of part files) or loose (every part its own file in a ZIP). A set is one storage entry, with no fixed limit (the room in `localStorage` decides); the schema version goes up with a migration. No dragging or free layout here (that is the owner's other app).

**ADR-0004, toolchain.** Vite with Svelte (TypeScript strict, no SvelteKit), Prettier with `printWidth` 88, ESLint, Vitest, npm. Do not add SvelteKit, a router library, a CSS framework or another formatter, linter or package manager without a new ADR that the owner accepts. Keep `manifold.wasm` loadable under the bundler (static asset plus `locateFile`).

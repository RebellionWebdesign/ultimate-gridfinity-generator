# ADR-0008: 3MF layout for slicers

- **Status:** Accepted (agent decision after the owner's slicer tests, 2026-11-02; the owner may overrule). Replaces the first version of this ADR (Bambu-style files).
- **Source:** owner tests in Bambu Studio 02.08.02.61; Bambu Studio source, tag v02.08.02.61 (`src/slic3r/GUI/Plater.cpp`, `src/libslic3r/Format/bbs_3mf.cpp`), AGPL-3.0; 3MF Core Specification (3MFConsortium/spec_core, BSD-2-Clause)

## Context

The owner's first 3MF showed in Bambu Studio "The 3mf file has invalid config, load geometry data only", the colour (green) was lost and the parts were independent objects. A second version imitated Bambu's own files (`model_settings.config`, `project_settings.config`); the message stayed and the colours came out swapped (lid black, text red).

What the Bambu Studio source shows (v02.08.02.61):
- The message comes from `Plater.cpp`: a project config is rejected when its printer model is not a Bambu one **and** `check_project_config()` fails. In this version that function returns false whenever `nozzle_diameter` is missing, even for an empty config. Every 3MF from another tool without a Bambu project config therefore shows the message; it is an information notice, the geometry loads. Newer sources (master) return true for an empty config.
- A 3MF counts as Bambu's own only when `<metadata name="Application">` starts with `BambuStudio-`. Our file must not claim that.
- For other 3MF files Bambu reads colours only from `m:colorgroup` / `m:color` (3MF Materials Extension; the importer has no `basematerials` handling) through `pid`/`pindex`, and then opens its colour dialog, in which the user maps each colour in the file to a filament. The first two versions of our writer used `basematerials`, so Bambu saw no colours at all. Without a project config the colours of the printer's own filament slots apply (here slot 1 black, slot 2 red), which explains the "swapped" colours of the second version: it was Bambu's own slot order, not ours.
- Supplying a project config that passes the check (with `nozzle_diameter`) would make Bambu apply it as the project's printer and filament settings, replacing the user's presets with defaults. Not acceptable.

## Decision

- Write a **plain 3MF Core file**: `[Content_Types].xml`, `_rels/.rels`, `3D/3dmodel.model`. No vendor files, no `BambuStudio:` metadata, no production extension.
- The lid is **one object made of components**: lid, stacking lip, text and symbol stay separate meshes (never merged, ADR-0003) and stay registered to each other. Each part points to its own colour in an `m:colorgroup` (`pid`, `pindex`; colour as `#RRGGBB`).
- The main body is named after the part type (Lid, Bin, Base).
- No placement transform: slicers centre the object themselves.

## Rejected

| Option | Why not |
|---|---|
| Bambu-style `project_settings.config` / `model_settings.config` | Not an open standard (Bambu Studio's own project format, AGPL source); invalid-config notice stays; risks overwriting the user's printer and filament presets |
| Claiming `Application = BambuStudio-…` | Misrepresents the generator |
| Separate top-level objects (the first version) | Each is placed on its own |

## Consequences

- In Bambu Studio 02.08.02.61 the notice "invalid config, load geometry data only" still appears; it is harmless and also shown for 3MF files from other tools. The colour dialog then lets the user map colours to filaments.
- Not verified in a slicer by the agent; the owner re-tests.
- No Bambu-specific code or text is copied or needed.

## Update of 22 November 2026: a set on one plate, no plates in the file

Read in the current Bambu Studio source (master, `bbs_3mf.cpp`, `Plater.cpp`; read only) after the owner's first test of a set 3MF (one plate per piece; the pieces appeared beside the bed, the base came out black, "laid over the boundary of plate"):
- The plates of `Metadata/model_settings.config` are applied only when the file carries a loadable project config (`if (load_config) … load_from_3mf_structure`); otherwise Bambu calls `reload_all_objects()` and ignores them. A plain 3MF never gets plates (see Rejected: no project config).
- For a 3MF that is not Bambu's own, Bambu colours the preview from `m:colorgroup`, opens its dialog that maps the colours to filaments, and centres the whole group of objects around the middle of the bed. A colour that matches no loaded filament ends on filament 1.

Decision: in a set (several pieces in one file) the pieces are laid side by side on the first plate with a gap of 5 mm and a margin of 5 mm, the group in the middle of the plate (`packPieces` in `src/export/tileLayout.ts`). A piece that fills the plate, or what does not fit, goes on a further plate; the plate list in `model_settings.config` stays (harmless, ignored by Bambu), the positions then follow the grid of Bambu's plates and the user presses Arrange. A loose export has one piece per file, in the middle of the bed. The colours stay as written; the user maps them in Bambu's dialog.

Not verified in a slicer by the agent: the owner re-tests a set on one plate and a set that needs more than one.

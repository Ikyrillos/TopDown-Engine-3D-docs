# Unofficial Package Guides

A tutorial site with one guide for each package. The home page shows the packages as a grid. Built with [Astro Starlight](https://starlight.astro.build/).

The first guide is **TopDown Engine 3D** (`/tde/`). It takes a reader from an empty Unity scene to a character that equips a weapon and does damage, one small module at a time. The rest of this file is about that guide, unless it says otherwise.

This is an independent project. It is not affiliated with or endorsed by More Mountains, the makers of TopDown Engine.

## Adding a package

1. Add an entry to `src/data/packages.ts`. This makes its card on the home page and its footer note.
2. Put its pages in `src/content/docs/<slug>/`, with an `index.mdx` as its overview.
3. Add its pages to the sidebar in `astro.config.mjs`. The sidebar is shared by all pages and holds only TopDown Engine 3D now, so split it by package when you add the second one.

The components `ModuleHeader`, `Checkpoint`, `Sources`, `ProgressTracker` and `ShortestPath` still assume TopDown Engine: module ids, source links and saved progress would clash. Adapt them before another package uses them.

## Status

**The eight shortest-path modules are Verified**: they were run on 27 November 2026 with Unity 6000.6.8f1 and TopDown Engine 5.1, using earlier wording of the same steps. They still have no screenshots. Every other module is marked `Draft · Unverified in Unity`. Many field names and behaviours were checked against the TopDown Engine 5.1 scripts, which is not the same as running the steps.

## Quick start

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open the address printed in the terminal.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm test` | Checks the quiz rules, the firing-range timing model, the wording, the mistake examples, the weapon animation sets, the value snapshots and the gun numbers |

The output in `dist/` is a static site that needs no backend. Set `site` in `astro.config.mjs` before deploying if you want a sitemap.

## What the guide covers

| Group | Modules |
| --- | --- |
| 0 · Start here | Test scene, project versions and layers |
| 1 · Character | Logic root and Model, spawning, abilities, target dummy |
| 2 · Weapons | Weapon anatomy, melee weapon, projectile weapons, pistol, assault rifle, SMG, LMG, shotgun, sniper rifle, rocket launcher, grenade launcher, crosshair |
| 3 · Animation | Animation basics, Animator parameters, attack timing, choosing Mixamo animations, aimed movement and layers, movement, holding and aiming, put away and draw |
| 4 · Equip and grip | Hand socket, weapon switching, two-hand IK for long guns |
| 5 · Damage | Damage and layers, health reactions, first hit check |
| 6 · Inventory | Inventory setup, item pickers |
| 7 · Feel, saving and skills | Feedbacks (MMF Player), save and load, your own ability |
| 8 · Camera and Cinemachine | Camera ideas and follow camera, framing and feel, zones, confiner and isometric view |
| Reference | Glossary, printable values sheet, animation helpers and parameters |

The shortest path to a first melee hit is `0.1 → 1.1 → 1.2 → 1.4 → 2.2 → 4.1 → 5.1 → 5.3`. The route to an animated rifle is `2.3 → 3.3 → 3.4 → 4.3`, then `3.5 → 3.6 → 3.7`.

Modules 3.7, 7.2, 7.3 and 8.3 contain C# scripts written for this guide. They have not been compiled in Unity yet.

Modules 7.1 to 7.3 list the engine’s scripts (`src/data/feedbackList.json`, `feedbackHelpers.json`, `feedbackSprings.json`, `abilityList.ts`, `saveScripts.ts`). Names and requirements were read from the TopDown Engine 5.1 scripts; the descriptions are written for this guide. The generator is not part of this repository, so edit the files by hand, and recheck them and the counts in `tests/scriptLists.test.mjs` when the engine version changes.

The camera pictures in module 8 are drawn by `src/lib/camera.ts`, which follows Unity’s camera math; they are not Unity screenshots.

Version 1 is 3D only. 2D, enemy AI, multiplayer, accounts, comments, a CMS and translations are out of scope.

## Project layout

```
astro.config.mjs           Site title, sidebar, fonts
src/
  content/docs/index.mdx   Home page: the package grid
  content/docs/tde/        One .mdx file per module, grouped by category
    reference/             Glossary, values sheet, animation helpers
  components/              Module header, checkpoint, quiz, prediction, calculators
    diagrams/              Diagrams used inside modules
  data/                    Package list, recall questions, spot-the-mistake examples, weapon animation sets
  lib/                     Firing-range timing model, isometric drawing helpers
  styles/custom.css        Theme, layout and print styles
  assets/                  Screenshots and clips, grouped by module id
tests/                     Run with npm test
```

## Writing a module

Each page follows the same order: `ModuleHeader`, recall questions (where used), **The idea**, diagram, steps, spot the mistake (where used), verification check, common failures, your turn (where used), official source, next module. After each block of steps, add a value snapshot of what that block changed. Copy an existing page such as `src/content/docs/tde/weapons/melee-weapon.mdx`.

When you add or renumber a module, update the places that list modules:

- the sidebar in `astro.config.mjs`
- the `modules` list in `src/components/ProgressTracker.astro`
- the nodes in `src/components/diagrams/LearningPathDiagram.astro`
- the source list in `src/components/Sources.astro` (the build fails for an unknown id)
- the `NextModule` cards on neighbouring pages
- `src/components/ShortestPath.astro` and `shortestIds` in the learning map, if it is on the first-hit path

If you change a value readers type into Unity, also update `src/content/docs/tde/reference/values.mdx` and any quiz question or prediction that mentions it.

### Value snapshots

`<UnityInspector>` shows the object to select, the component, its group and section, and each value before and after.

- Give `type` (the engine class name), the field's on-screen `name`, and `to`. The group, section and starting value come from `src/data/inspector.json`, which was read from the TopDown Engine 5.1 scripts.
- Add `from` only when an earlier step, a copied prefab or AutoBuild already changed the value.
- For Unity's own components and windows, use `builtIn` and give `from` yourself.
- The build fails on an unknown field, a dropdown value that does not exist, or a checkbox value other than `On` or `Off`.

### Plain English

Many readers are still learning English. Use short sentences, one action in each, and no idioms. Explain a hard word in `src/data/words.ts` and list it in the page's `<Words>` box; the glossary shows the same list. In text, use the names Unity shows (**Melee Weapon**, not `MeleeWeapon`).

### Wording

Use the words in the [glossary](src/content/docs/tde/reference/glossary.mdx). `npm test` fails if a page uses a word the glossary lists under "Not:".

### Recall questions and predictions

Recall questions live in `src/data/recall.ts` and test an earlier module. `npm test` enforces these rules:

- three options with the same number of words and similar lengths
- the position of the right answer varies, and it is rarely the longest option
- every option explains why it is right or wrong
- the tested module has a link in `moduleLinks`

Only ask about, or predict, behaviour you have checked in the engine scripts or in Unity.

### Spot the mistake

Examples live in `src/data/mistakes.ts`. Each has exactly one wrong value, a reason for every row, and no highlighting that gives the answer away. Place them after the correct steps, never before: a reader needs to know the right version first.

### Mixamo animation sets

The weapon picker in module 3.3 reads `src/data/animationSets.ts`. Give a clip a `name` only if you have confirmed the exact Mixamo name; otherwise give a `search` term. The current names come from public listings of the library, so check them on mixamo.com when you test module 3.3. Never commit downloaded Mixamo files to a public repository.

### Progress saved in the browser

Verification check boxes are stored in `localStorage` as `tde-guide-v1:<module id>`, by position. Adding, removing or reordering checks changes what a returning reader sees as ticked.

## Marking a module as verified

1. Run every step of the module in a clean Unity project.
2. Fix any step that did not match.
3. Save a screenshot or clip in `src/assets/<module id>/` and replace the page's `Capture Slot` box with it.
4. On the page's `ModuleHeader`, set `verifiedDate` to the date and `engineVersion` to the Unity and TopDown Engine versions you used. Use `verifiedNote` if the page changed after the test, and say what was not checked.
5. Update the "not yet run in Unity" notes on the guide's overview page, the values sheet and, for 2.3, the module itself.

## Content rules

- Do not mark a module as verified until it has been run in Unity.
- Write original text and make original images. Do not copy the official documentation; link to it.
- Do not publish engine source code or paid asset files.
- Check asset licences before showing assets in screenshots. Unity primitives are the safe choice.
- Keep the site labelled as unofficial.

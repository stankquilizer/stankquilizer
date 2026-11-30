# stankquilizer - Codex project handoff

_Last updated: 2026-12-01_

This document is the durable project brief for future coding sessions. Read it before changing code. It condenses the useful decisions and requirements from the supplied Claude conversation export, the later ChatGPT project work, and the repository state checked on 2026-12-01. It is intentionally focused on decisions, architecture, constraints, and known gaps rather than a transcript.

## 1. Start here: repository map and safety rules

Repository: https://github.com/stankquilizer/stankquilizer

### Verified repository state (2026-12-01)

- `main` is the production branch.
- The root `index.html` is the live public-site source. The repository README says it contains the existing v3.7 + Category 5 player and loads the root `telemetry-client.js` additively.
- `public-site-connected/index.html` is a reference/integration copy based on the v3.7 foundation. **Do not replace the root `index.html` with this copy** unless the owner explicitly requests it and the exact build has been reviewed.
- `wrangler.jsonc` currently sets Cloudflare static assets to `"directory": "."`. Treat files added anywhere in the repository as potentially deployable static assets. Do not add secrets, private logs, source conversation exports, or sensitive operational notes to the public tree.
- The repository README describes a Cloudflare Worker-backed private observatory, a D1 event store, an authenticated owner control room, a validated/idempotent telemetry collector, and an additive public telemetry client.
- The README states that the telemetry client sends random visitor/session identifiers and a bounded event queue, and does not upload the raw Category 5 local-memory profile. It also states that IP, location, names, full URLs, raw visitor memory, and user-agent data are not stored.
- The collector endpoint currently documented in the README is `https://stankquilizer-telemetry.stankquilizer.workers.dev/collect`.
- Never commit `OBSERVATORY_PASSWORD`, Cloudflare API tokens, account credentials, or other secrets. The observatory password belongs only in the Cloudflare Worker secret named `OBSERVATORY_PASSWORD`; the README recommends Cloudflare Access as an additional perimeter.
- `test/pipeline.test.mjs` is the main-branch Node test suite. It exercises collector validation/idempotency, SQLite migration behavior, auth/QA paths, and other pipeline checks. Read the actual test file before assuming its current coverage.
- There is a separate experimental branch, `archive/maximal-starter`, containing the maximalist visual prototype under `prototypes/maximal-starter/`. Keep it separate from production unless the owner explicitly asks to integrate it.

### Non-negotiable change discipline

1. Inspect the current branch, files, tests, and recent history before editing. Do not rely on old summaries as proof of the current code.
2. Do not rewrite the root site or replace large sections wholesale when an additive, isolated change will do.
3. Do not merge `archive/maximal-starter` into `main` by assumption. The maximal prototype is experimental and has not been approved as a production replacement.
4. Preserve working features and existing minimal light/dark experiences unless the owner explicitly asks to change them.
5. Keep feature state isolated and namespaced. Avoid global CSS selectors or shared state that can unintentionally alter unrelated views.
6. Do not invent track titles, release data, assets, audio URLs, business logic, or test results. If a source file or asset is missing, say so and ask for it.
7. Do not claim browser/device QA based only on syntax checks or static assertions. Report exactly what was tested and what remains untested.
8. Keep a concise, cumulative changelog with semantic versioning when delivering substantial updates.
9. Prefer free solutions and dependencies. The owner has repeatedly said they want features to be free. Check current free-tier limits before recommending a hosted service; do not imply that a service is permanently free.
10. The owner values direct technical honesty over reassuring language. If something is a prototype, heuristic, unsupported, or not verified, label it clearly.

## 2. Product identity and design direction

stankquilizer is an independent music producer's personal music website. The audience is relatively small; the goal is to make the site distinctive, personal, memorable, and unusually thoughtful without adding features just for feature count.

### Global style and copy preferences

- Default to lowercase for website copy, UI labels, navigation, headings, status text, and brand references.
- Use the brand spelling `stankquilizer` in lowercase. Preserve intentional release styling such as the album title `STNKQLZR` when it is being used as the release's actual title.
- The owner has specifically asked to remove accidental uppercase forms of the site name and use `stankquilizer - music` rather than `Stankquilizer - Music`.
- Avoid em dashes in project-authored copy. Use a normal hyphen instead.
- The owner likes understated, eerie, mysterious, transmission-like details. Avoid generic template aesthetics, gimmicks, clutter, and excessive explanatory copy.
- The owner has asked for no generative/AI-generated features as part of the website's feature concepts.
- The owner likes unusual interactions, but they must feel intentional and polished rather than arcade-like or childish.
- A reset control was previously requested to be styled as `res(e)t`.

### Minimal identity

The original site is a dark, minimal music/release page. The minimal design is valuable and should remain a first-class experience, not be discarded to make room for experimental ideas.

The owner likes:
- clean release listings with actual cover art;
- restrained, complementary hover outlines/accent colors per album;
- subtle header/background motion;
- a visible but tasteful equalizer;
- understated interaction feedback;
- carefully placed persistent controls;
- mobile layouts that do not feel cramped.

Do not add noise, motion, or controls merely because they are possible. Preserve whitespace and hierarchy.

### Maximal identity / visual concept

The maximal direction evolved through several iterations. The current creative target is:

> An alien civilization's ambient music archive, discovered on a forgotten computer from 2002, rebuilt with modern technology.

The owner specifically referenced old Bryce 3D ambient-CD imagery: alien floating worlds, impossible landscapes, fractal terrain, fractured horizons, planets/moons, chrome spheres, atmospheric fog, stars, orbital structures, distant light, and strange geometry.

Modernize that reference. It must not look like a literal retro website, scrapbook, or vintage paper collage.

Use:
- a rich spectrum of blues: icy/baby blue, cyan, periwinkle, electric blue, lavender, chrome highlights, translucent glass, spatial gradients;
- layered, overlapping, asymmetrical album objects that feel like they occupy a digital space;
- alien floating worlds and atmospheric environmental backgrounds;
- carefully controlled data-mosh, organic/blob, and atmospheric flashlight/illumination visual languages;
- smooth, responsive, choreographed motion with distinct behavior per release.

Avoid:
- paper, tape, torn edges, scrapbook textures;
- orange/brown vintage palettes;
- generic sci-fi dashboards and generic vaporwave;
- one-note monochrome blue;
- gratuitous glitching, flashing, or visual noise.

The maximal identity is a separate visual experience, not a recolor of the minimal identity. Earlier decisions were:
- minimal and maximal identities should remain separate;
- maximal light should be the default when entering maximal, with maximal dark as an option;
- minimal dark should remain the default for minimal;
- visitors should choose minimal or maximal (a random/chance choice was also discussed as an optional mode);
- remember the visitor's choice rather than asking on every visit;
- switching identity should not interrupt current playback or needlessly reset the current song, queue, or volume;
- maximal radio should have its own layout, controls, artwork positioning, and presentation, not merely a reskin;
- maximal radio should use a different 12-track collection from minimal radio.

Treat these as design intent for the prototype until the owner explicitly approves production integration.

## 3. Release catalogue and confirmed metadata

The five known releases, in display order:

| Order | Release | Track count | Release date | Genres |
|---|---|---:|---|---|
| 1 | `STNKQLZR` | 12 | 2026-07-01 | instrumental, experimental, alternative, EDM, industrial, electropop, hyperpop |
| 2 | `summer two six ep` | 7 | 2026-08-31 | experimental, alternative, EDM, rage, hyperpop, lo-fi, glitch-hop, wonky |
| 3 | `from now on...` | 8 | 2026-09-03 | vaporwave, sample ambient, plunderphonics, electronic, ambient techno |
| 4 | `u with me?` | 8 | 2026-09-10 | ambient, abstract hip-hop, cloud rap, drone, plunderphonics, sample-based, experimental, electronic, instrumental |
| 5 | `ultimate lie` | 8 | 2026-09-17 | dark ambient, hypnagogic, ethereal, experimental, lo-fi, instrumental, cloud rap, drone, sample-ambient, plunderphonics, electronic |

Dates should be stored in an unambiguous ISO form (YYYY-MM-DD) and displayed in a consistent human-readable format. The final genre lists above supersede earlier drafts. Preserve the supplied spelling `hypnagogic`.

A sixth release exists as a planned/unreleased placeholder:
- title: `???`
- no cover art until the owner supplies/releases it;
- do not invent release date, genres, track names, or artwork;
- present it as unreleased/unknown only where the owner has approved that treatment.

### Historical Untitled links

The original album links were Untitled project pages. The owner later began moving toward independence from Untitled. Historical links from the earlier site:
- `STNKQLZR`: https://untitled.stream/library/project/OPgCT2BgNTBrrKePJIsNX
- `summer two six ep`: https://untitled.stream/library/project/G465X2D869UJpOWI4dIBQ
- `from now on...`: https://untitled.stream/library/project/mBKVJxCc8qqDsZfmdB9Jw
- `u with me?`: https://untitled.stream/library/project/mWyUU0MZxGXJ9i69dh8t6
- `ultimate lie`: https://untitled.stream/library/project/m6W748e3pLY4AoFSfXpoJ

These are historical references, not a requirement to keep using Untitled. Do not reintroduce external Untitled links into native album pages unless the owner asks.

## 4. Radio/player requirements and history

The radio is a distinct feature and should keep its own identity even as the owner pursues independent album pages and downloads.

### Original radio behavior

- A visitor initially sees the invitation `silent until you press unmute` with `stankquilizer radio` beneath it. A small `now playing` area may sit above if it fits cleanly.
- The visitor activates the radio once; the site creates a shuffled queue of all 12 supplied radio tracks and immediately begins playback.
- Play the next shuffled track automatically when the current track ends.
- Do not repeat a track until all 12 have played. At the end of the cycle, reshuffle and begin a new cycle.
- Show a compact persistent player near the bottom of the screen with track title and source album.
- Controls discussed: pause/play, next, and sound/volume. The volume control should open above the sound button on click (and hover on desktop), rather than permanently taking space in the player.
- Keep the player compact and usable on phones. Ensure it never collides with the back-to-top control.
- The owner wanted a live equalizer while playing instead of a long progress-style bar.
- The play button's background should use a circular crop/variation of the current track's album cover; if that is not practical, use a well-matched album color treatment.
- The player and reactive visuals must not disappear merely because the visitor stops moving or becomes idle while audio is playing.

### Track-to-album mapping

The 12 radio tracks were supplied in this order:
- tracks 1-4: `from now on...` (album 3)
- tracks 5-8: `u with me?` (album 4)
- tracks 9-12: `ultimate lie` (album 5)

Known track titles preserved in the later prototype:
1. `i get high`
2. `i feel like you're the only one`
3. `in the sunken place`
4. `zzz...`
5. `the seraphim`
6. `fake gifted`
7. `stankquilizer type beat`
8. `unimagineable probability`
9. `ignantamus`
10. `the chops`
11. `life of the loop`
12. `the earth i scar`

Treat these as the known titles from the project notes/prototype; verify against current source assets before changing spelling or track order. Do not fabricate the remaining catalogue titles for other releases.

### Audio-reactive systems

- A shared Web Audio analyser was used to power reactive title/cursor/background/particle behaviors.
- The 12 radio tracks can each have a track-specific visual mood, accent color, and particle behavior. This is for the 12 radio songs, not automatically every song in the full discography.
- The owner specifically wanted particles to respond more clearly to actual song energy; the color wash could remain subtler.
- The tracks were described as relatively low-volume / not especially bass-heavy, so sensitivity needed calibration rather than assuming strong bass peaks.
- A previous implementation had a jitter mode that ignored audio data. It was identified as a bug and corrected in the earlier work. Do not reintroduce a mode that only appears audio-reactive while ignoring analyser data.
- The previous collaborator used Python/ffmpeg analysis of the 12 audio files to estimate loudness/bass/treble reference levels. If the original audio files are available, remeasure rather than guessing.
- Distinguish true analyser-driven reactivity from time-based animation or random motion. Never claim real beat detection unless actual beat detection is implemented and tested.
- Respect autoplay restrictions: audio should begin only after a user gesture where required by the browser.
- Keep visual effects from gating or delaying audio playback.

## 5. Completed feature roadmap from the earlier minimal site

The owner originally organized features into categories and wanted to complete them one category at a time. Categories 1-5 were described as completed in the Claude handoff summary; the main repository README now describes the later v3.7 foundation and Category 5 v2 work. Always inspect the current source to verify what is actually present.

### Category 1 - shared audio-reactive foundation

- One shared Web Audio analyser feeding multiple visual systems.
- Reactive title, cursor, and background particles.
- Prefer one analyser/data pipeline over separate duplicated audio contexts.
- Calibrate to the actual supplied audio, especially because the radio tracks are not heavily bass-driven.

### Category 2 - radio identity

- Radio presented as a transmission, with a `live · fm` identity.
- Signal-lost / reconnect-style transitions.
- Fullscreen listening mode.
- Radio presentation should feel atmospheric and coherent with the rest of the site.

### Category 3 - track-specific states

- Each of the 12 radio songs can cast its own visual state, color, and particle behavior.
- Scope this to the 12 radio songs unless the owner expands it.
- Particle motion should respond to real analyser energy, not merely use a different random animation per song.
- The owner explicitly allowed desktop-only treatment if a feature would be too heavy or cluttered on mobile, provided the trade-off is explained.

### Category 4 - album portals and artwork reveal

- Album cards act as portals.
- Artwork reveal should be thorough, smooth, and hover-driven on desktop.
- A hover title distortion briefly changes letter `o` to `0`, then restores it. Keep this restrained, not constant.
- Cursor tint can reflect the hovered album's accent.
- The owner preferred a more expansive artwork reveal direction during brainstorming, but wanted to be able to switch approaches if it did not look right.
- Album portal effects may be omitted or simplified on mobile if they would clutter the screen.

### Category 5 - on-device memory and session evolution

- Site memory uses browser-local storage (historically localStorage) to track visits, tracks heard, and albums visited.
- Returning visitors can receive subtle recognition text.
- A local-time message appears from 12:00 AM through 5:59 AM, using the visitor's own local time, not the owner's time. It should include the exact current local hour and minute, e.g. `it's [their local time], you should probably be asleep`.
- Some session evolution is tied to actual listening duration rather than merely time spent with the page open.
- The owner wanted session-only progression for certain milestones, with a very subtle glow at 10 minutes and distinct small symbols at 20 minutes. They asked to reduce excessive circles and vary the symbols.
- A fullscreen transmission log was part of the plan.
- Treat privacy carefully: local memory should remain local. The current telemetry design intentionally does not upload the raw local-memory profile.

### Additional ideas requested across the early conversations

These are historical requests/ideas; verify whether each exists before rebuilding it:
- a subtle animated header background and a more visible equalizer across the intro region;
- per-album dark complementary hover outlines;
- a `pick an album for me` random album link beneath the release list that actually navigates to the selected album;
- five-click title interaction: title briefly inflates on each click as feedback, then many falling/floating `stankquilizer` words appear (inspired by the old Google Zerg Rush interaction);
- cursor trail and custom cursor;
- restrained VHS-style glitch;
- keyboard navigation;
- randomized boot-up sequence;
- remove unwanted blue focus rectangles without removing visible keyboard focus accessibility;
- idle-state dimming;
- share icon next to equalizer/player controls on all five release cards;
- custom 404 page with casual lowercase copy;
- remember the last release the visitor directed to (rather than confusing this with last played);
- Open Graph preview image;
- optional faint ambient sound toggle, separate from the actual radio;
- back-to-top control placed so it never overlaps the player;
- time-of-day mood shift with daytime colors restrained enough not to flashbang visitors;
- after roughly 20-30 seconds away/switching tabs, browser tab title can say `the noise misses you`;
- a simplified secret key sequence can randomize/reorder the page sections for a temporary chaos mode;
- a PDF/export interaction with a specific message was requested, but the exact message is not recoverable from the handoff summary. Ask the owner for the exact copy before implementing it.
- Some copy was explicitly meant to be replaced later (including the About section and the `all the sounds reserved` footer text); do not assume old placeholder copy is final.

## 6. Independence from Untitled: album pages, streaming, downloads

The owner wants to become independent of Untitled over time:
- Native album detail pages on the stankquilizer site.
- Individual song playback and downloadable album ZIPs.
- They discussed supplying separate MP3 files and ZIP archives, including 320 kbps MP3s.
- The radio remains its own separate feature; do not conflate radio queue behavior with album-page playback.
- Cloudflare R2 was considered but the owner was concerned about cost. Backblaze B2 and GitHub were also discussed as possible alternatives. The owner strongly prefers a genuinely free approach. Re-check current pricing, bandwidth/egress limits, storage limits, and terms before recommending any provider.
- Do not assume GitHub is suitable for large-scale audio streaming or ZIP distribution without checking repository limits, bandwidth, and CDN behavior.
- The maximal prototype has native album page files under `prototypes/maximal-starter/albums/`, but that does not prove that the production site has complete native album pages or production audio hosting.
- The prototype album page track counts are 12, 7, 8, 8, and 8. Some complete track titles were not available in the source; placeholders were deliberately left rather than inventing names.
- A `???` / unreleased page exists in the prototype. Do not reveal private unreleased assets or metadata.

### Asset handling

- Original high-resolution album covers are needed for sharp display. CSS cannot restore detail from a small embedded image.
- The owner was instructed to upload one original high-quality PNG/JPG per release directly in chat. Do not assume an original cover is available merely because an older low-resolution/base64 version exists.
- Confirm actual file names, dimensions, and quality before changing cover paths.
- Do not invent audio paths or claim a ZIP/download is functional without checking the actual files and hosting.

## 7. Maximal prototype branch: current scope and caveats

Branch: `archive/maximal-starter`

Primary files:
- `prototypes/maximal-starter/index.html`
- `prototypes/maximal-starter/verify.test.mjs`
- `prototypes/maximal-starter/albums/stnkqlzr.html`
- `prototypes/maximal-starter/albums/summer-two-six-ep.html`
- `prototypes/maximal-starter/albums/from-now-on.html`
- `prototypes/maximal-starter/albums/u-with-me.html`
- `prototypes/maximal-starter/albums/ultimate-lie.html`
- `prototypes/maximal-starter/albums/unreleased.html`

The prototype is an experiment, not an approved replacement for production.

### Visual systems and interactions

The owner asked for the three effects below to become the main design language, not just optional decorative add-ons:

1. **Data mosh** - controlled image/landscape displacement, fragmented/reconstructed surfaces, displaced trails, artwork bleed, and restrained transmission corruption.
2. **Blob tracking** - organic interconnected forms and liquid/alien terrain that merge, split, and respond to pointer proximity.
3. **Flashlight / atmospheric illumination** - a moving light source that reveals surfaces and hidden details through an atmospheric dark field.

The owner clarified that these should be visual styles, not just simple effects. The photism system is treated as a creator-authored per-album exposure/movement choreography, with different movement profiles per release. Cover hover can select between data-mosh and photism treatments.

Per-release motion intent:
- `STNKQLZR`: chaotic, fragmented, rapid shifting.
- `summer two six ep`: energetic orbital / explosive movement.
- `from now on...`: slow, fluid drifting.
- `u with me?`: soft, floating, interconnected movement.
- `ultimate lie`: dark, elusive, slow reveal.

Other maximal prototype requirements:
- 60 interaction/system controls on the main prototype page.
- 10 interactions on each native album page.
- A `???` unreleased album page.
- A large field of random thematic phrases; phrases should be positioned in measured free space with collision buffers rather than randomly placed over important content.
- The phrase `all of this is still moving.` has a subtle twitch; the word `moving` moves when hovered.
- Ten distinct alien-world environment variants, selected with equal probability on each page load, with light and dark adaptations.
- The prototype prewarms 20 world/theme combinations (10 worlds x 2 themes). It does **not** pre-render every possible combination of all 60 UI controls. Avoid repeating the claim that every possible interface combination is preloaded.
- Image decode and font readiness are awaited; failures should settle without hanging the loader.
- The loader was set to a minimum display time of 5 seconds and extends until image/font preparation completes. This is a presentation/preparation gate, not a substitute for compressing assets or optimizing runtime work.
- Reduced-motion support, touch-device handling, and responsive CSS are present in the prototype.
- Main page and album page structural checks were added.

### Prototype verification status

The previous implementation summary reported 16 structural/syntax checks passing after the world/prewarm/phrase update. The test file checks such things as:
- inline script syntax;
- loader boot order;
- native album-page links instead of Untitled links;
- independently controllable mosh/blob/beam effects;
- photism/data-mosh hover selection;
- collision-aware phrase placement;
- release track counts and 10 interactions per album page;
- unreleased page behavior;
- reduced-motion and loader requirements;
- CSS structure and no em dashes.

**Important:** these are primarily structural/syntax tests. No complete browser automation or real-device visual QA was reported. Re-run the current test file and perform actual desktop/mobile browser testing before relying on the prototype.

## 8. Performance, accessibility, and responsive requirements

The owner repeatedly emphasizes that the site must look intentional on phones, not merely be a shrunken desktop layout.

- Treat mobile as a deliberate layout with its own hierarchy, spacing, touch targets, and control placement.
- Test at narrow widths, including 320px.
- Avoid hover-only essential functionality. Provide touch equivalents or omit desktop-only interactions on touch devices.
- Keep the radio usable on phone and ensure floating controls do not overlap.
- Respect `prefers-reduced-motion`; provide a genuinely reduced experience, not just a shorter animation duration.
- Avoid flashing, abrupt high-contrast daytime palettes, excessive simultaneous animation, and visual effects that obscure text.
- Pause or reduce offscreen/nonessential effects when appropriate, but never hide the radio player or stop its visible reactive state simply because the visitor is idle while music is playing.
- Prefer transform/opacity animation and bounded particle counts. Avoid expensive layout loops and unbounded DOM growth.
- Use smooth, consistent easing for transitions, but do not blanket-apply `transition: all` where it causes unintended transitions or performance problems.
- Image decoding and font readiness can be handled without blocking indefinitely; handle failed resources gracefully.
- Prewarming likely states can help, but preloading every combination of many independent controls is combinatorially expensive and was not implemented. Profile before adding more prewarm work.
- Check keyboard focus visibility. Removing the unwanted blue click highlight must not make keyboard navigation inaccessible.
- Test audio behavior under browser autoplay restrictions and with sound permissions denied.

## 9. Testing and delivery expectations

The owner repeatedly asks for bug fixes and thorough testing with every meaningful feature.

Recommended workflow:
1. Inspect existing implementation and write down the exact behavior to preserve.
2. Make a small, isolated change.
3. Run relevant project tests and syntax checks.
4. Add regression tests for the new behavior and for likely regressions.
5. Test in an actual browser at desktop and mobile sizes.
6. Test keyboard-only use, touch use, and reduced motion.
7. Test audio start/pause/next/end-of-queue/volume, page visibility changes, and reload persistence where relevant.
8. Check console errors, network failures, missing assets, and layout overflow.
9. Report test commands and actual outcomes. Separate automated structural tests from browser/device checks.
10. Provide a clear changelog and exact deployment steps.

Known testing approaches from prior work:
- Node's built-in `node:test` framework.
- Extract inline scripts and run `node --check` or parse with `vm.Script`.
- Small fake-DOM/audio harnesses can test isolated logic, but they do not replace browser testing.
- Main branch has `test/pipeline.test.mjs`.
- Maximal prototype has `prototypes/maximal-starter/verify.test.mjs`.

When delivering a change:
- State which branch was modified.
- State which files changed.
- State which tests ran and whether they passed.
- State what was not tested.
- Include a semantic-version-style changelog for substantial updates.
- Give exact, beginner-friendly deployment instructions. The owner sometimes works from a phone and has previously needed very explicit GitHub/Cloudflare/Netlify steps.

## 10. Hosting and deployment history

Historical setup:
- The earlier minimal site was a single self-contained HTML file deployed through Netlify.
- The owner needed explicit instructions for updating an existing Netlify site rather than accidentally creating a new site. For a Netlify drag-and-drop deploy, use the existing site's Deploys area rather than the generic new-site drop flow.
- A 404 page, OG image, and audio folder were part of the earlier deployment bundle.
- The project later moved toward GitHub and Cloudflare Workers/D1. The current repository README and `wrangler.jsonc` should be treated as authoritative over old Netlify instructions.
- Cloudflare R2 was considered for audio/ZIP storage, but cost was a concern. Backblaze B2 and GitHub were also discussed. No storage provider should be treated as selected for production without verifying the current repo and the owner's latest decision.
- For local static preview on Windows, PowerShell can run a Python HTTP server from the target folder. Use `py -m http.server 8000` or `python -m http.server 8000` depending on the installed launcher, then visit `http://localhost:8000`. Run the command in PowerShell, not inside the Python `>>>` REPL. If errors occur, inspect the exact error rather than guessing.

## 11. Known unknowns - verify before implementation

- Whether all historical minimal-site effects are still present in the current root `index.html`.
- Whether the current production site has full independent album pages, audio streaming, and ZIP downloads, or whether those exist only in the maximal prototype / planning.
- The final production decision for maximal identity and its separate radio playlist.
- The current exact production audio file paths and hosting provider.
- The high-resolution original cover art files.
- Complete track titles for all releases beyond the 12 known radio titles.
- The exact copy requested for the historical PDF/export feature.
- Whether every one of the prototype's 60 controls is a distinct, meaningful behavior; earlier test coverage counted controls and checked selected handlers, but did not prove every control's end-to-end behavior.
- Actual browser/mobile visual QA for the maximal prototype.
- The current deployment target and release process; inspect Cloudflare configuration and project docs rather than assuming the old Netlify flow still applies.

## 12. Suggested first action for Codex

Before implementing a new feature:
1. Read this file.
2. Inspect `README.md`, `wrangler.jsonc`, root `index.html`, `telemetry-client.js`, the collector/observatory code, and `test/pipeline.test.mjs`.
3. Check `git status`, current branch, and recent commits.
4. Run the existing tests without changing anything.
5. Inspect `archive/maximal-starter` only if the task concerns the maximal prototype.
6. Summarize the current architecture and identify the smallest safe implementation path.
7. Ask a focused question if a decision or asset is genuinely missing. Do not ask the owner to repeat information already documented here.

The priority is to keep the live site stable while steadily making it more distinctive, expressive, and technically dependable.

# Inspection and change notes

## Updated
- `jb.html`: refreshed the injection page presentation with three visual states.
- `loading-start.webp`: calm opening frame.
- `loading-active.webp`: animated in-progress scene.
- `loading-success.webp`: still success frame shown only after the existing script sets `body.done`.
- `cache.appcache`: added the three new local image assets.

## Existing execution logic
The existing `jb.js`, `core.js`, `mem.js`, firmware tables, and payload binaries were not edited. The success screen continues to depend on the existing `finishUI(payloadRunning)` result; it does not claim success based on a timer. The progress bar is indeterminate and does not invent a percentage. Reduced-motion preferences are respected.

## Important source-archive limitation
The supplied archive has 24 top-level project files but does not include the `patches/`, `legacy/`, or `14/` directories. `cache.appcache` refers to 89 absent paths, and `firmware.js` routes several firmware families to absent pages. The core patch files are also absent. As a result, the complete offline project and firmware-specific injection paths cannot be verified from this archive. No missing exploit or payload files have been generated.

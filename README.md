# PlayStation 4 project overview

A small, static GitHub Pages landing page for a personal hobby project.

The published page is intentionally informational only. It excludes executable
files, payloads, patches, exploit code, device-modification instructions, and
firmware compatibility claims.

This is an independent project and is not affiliated with or endorsed by Sony.
No bundled files or third-party assets are used.


## Loading-screen refresh

The injection page now uses three locally stored artwork frames: a calm start
state, an animated in-progress state, and a still success state. The existing
JavaScript execution flow and payload files were not modified as part of this
visual refresh. The animation respects the operating system's reduced-motion
preference and does not display a fabricated percentage.


## Archive completeness note

The supplied archive does not contain the `patches/`, `legacy/`, or `14/`
directories, although `cache.appcache` and `firmware.js` reference them. The
manifest therefore contains 89 file paths that are absent from this archive.
Those files were not reconstructed or fabricated, and firmware-specific
execution was not validated. The visual refresh is independent of those files.

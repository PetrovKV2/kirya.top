# Project memory

## Product intent & audience

- WebGL/3D weather-scene app featuring seasonal/mode-based skies (e.g. Snow mode with aurora borealis); users switch weather modes and expect visually convincing atmospheric effects.

## Brand personality & voice

- Atmospheric, naturalistic, subtle; effects should feel organic and premium, never neon or artificial.

## Visual design & UX direction

- Aurora (Snow mode): continuous flowing ribbons/curtains across the upper sky — not discrete vertical pillars or "candle" blobs.
  - Ribbon spine driven by multi-octave noise (fbm) + gentle overlapping waves across full sky width for seamless bending.
  - Fine, dense vertical rays that never dip to zero; smooth brightness variation; horizontal falloff only at far left/right sky edges.
  - Palette: emerald/teal fading to violet/magenta; subtle, non-neon brightness.
- Implemented as a fragment-shader effect inside the 3D scene (Three.js-style pipeline; TypeScript project).

## Decisions, constraints & rationale

- Removed periodic grid/sine-column ray spacing: sharp pow-sharpened `sin` columns were the root cause of the candle/pillar look; replaced with continuous noise-driven shaping.
- Kept upper-sky placement, brightness level, and gradient unchanged when reworking shape — only the ribbon formation changed.
- Aurora visibility is tied to Snow weather mode.
- Project builds and type-checks cleanly after changes; visual result needs in-browser preview confirmation (3D scene not verifiable headlessly).

## Open questions & assumptions

- Exact ribbon height, animation speed, and brightness may need tuning after user previews the scene.
- Assumed user wants aurora reserved for Snow mode only; behavior in other weather modes unconfirmed.
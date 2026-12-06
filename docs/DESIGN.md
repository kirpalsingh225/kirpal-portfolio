# Design notes

Selected direction: **light, minimal, editorial**, chosen by Kirpal.

## Template research

- [Ryan Fitzgerald / DevPortfolio](https://github.com/RyanFitzgerald/devportfolio): selected MIT-licensed foundation; Astro project structure and experience component pattern adapted, license retained.
- [BracoZS / Astro Starter Portfolio](https://github.com/BracoZS/astro-starter-portfolio): considered as another minimal developer template; no source copied.
- [Brittany Chiang / v4](https://github.com/bchiang7/v4): considered for project storytelling; no source or visual assets copied.

## Implementation

The hero uses oversized editorial typography and a restrained text aside describing the engineering focus; the decorative orbit diagram has been removed. Project panels use original illustrative interfaces rather than confidential screenshots. Folio has the largest project treatment; professional contributions remain clearly attributed to employment at SLRI Solutions.

Text and metrics are grounded in the supplied resume. Folio's tool count is an implementation fact, not a model-quality claim. ConjunctiScan's accuracy describes the project evaluation split, not clinical performance.

System fonts avoid external font requests. Initial entrance motion is short; scroll reveals are progressive enhancement. Decorative waveform animations have finite iterations. Reduced-motion preferences disable animation. Case studies support Escape, focus return, backdrop dismissal, and a close control that stays visible while reading.

No WebGL, Blender assets, GPU inference, or scroll-hijacking libraries are used. This direction favors legibility and fast access to the work.

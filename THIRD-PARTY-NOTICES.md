# Third-party notices

This project uses adapted components from [React Bits](https://reactbits.dev), modified for this portfolio's stack and theme tokens.

## React Bits components

- **AgentGate** — upstream: https://reactbits.dev/micro/agent-gate · local: `src/components/motion/agent-gate/` (`agent-gate.tsx`, `agent-gate.css`). Modified and typed for this portfolio.
- **AgentRelay** — upstream: https://reactbits.dev/micro/agent-relay · local: `src/components/motion/agent-relay/` (`agent-relay.tsx`, `agent-relay.css`). Modified and typed for this portfolio.
- **AnimatedContent** — upstream: https://reactbits.dev · local: `src/components/motion/animated-content.tsx`. Adapted to Motion (no GSAP) with a safe subset of props (no scrub, container, disappear or once-toggle options; a revealed block replays on viewport re-entry) and an optional `as` wrapper tag (`div`/`ul`/`ol`/`dl`/`li`) so list children can stagger. Modified for this portfolio.
- **ContextMeter** — upstream: https://reactbits.dev/micro/context-meter · local: `src/components/motion/context-meter/` (`context-meter.tsx`, `context-meter.css`). Modified and typed for this portfolio.
- **RewriteDiff** — upstream: https://reactbits.dev/micro/rewrite-diff · local: `src/components/motion/rewrite-diff/` (`rewrite-diff.tsx`, `rewrite-diff.css`, `compare.ts`). Modified and typed for this portfolio.

## React Bits license

Source: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md

````text
MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

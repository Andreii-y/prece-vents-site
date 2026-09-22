---
name: Pre-render hydration
description: The required rendering approach for crawlable static route HTML that React can hydrate.
---

Generate pre-rendered route markup with React's server renderer and validate the output in a headless browser.

**Why:** Serializing `document.documentElement.outerHTML` after a client render produces visible content but omits React's server-render hydration markers. Loading that snapshot with `hydrateRoot` causes hydration failures on every route.

**How to apply:** Use route-aware server rendering to create the initial root markup, keep `hydrateRoot` for non-empty roots, and make production builds fail when the browser validation detects hydration or page errors.
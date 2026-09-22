---
name: Production-safe pre-rendering
description: Required rendering and asset-resolution rules for crawlable static route HTML.
---

Generate pre-rendered route markup with React's server renderer and validate the output in a headless browser.

**Why:** Serializing `document.documentElement.outerHTML` after a client render produces visible content but omits React's server-render hydration markers. Loading that snapshot with `hydrateRoot` causes hydration failures on every route.

**How to apply:** Use route-aware server rendering to create the initial root markup, keep `hydrateRoot` for non-empty roots, and make production builds fail when the browser validation detects hydration or page errors.

Resolve image imports in server-rendered markup through Vite's production manifest before writing route HTML. Disable asset inlining so every imported image has a manifest entry, including small files.

**Why:** Vite's development SSR loader returns `/@fs/` image URLs. Those work in development but break after publishing because static production output only contains hashed asset paths.

**How to apply:** Enable the build manifest, map attached-asset source paths to emitted files, replace `/@fs/` URLs in every route, and fail the build if any development-only URL remains.
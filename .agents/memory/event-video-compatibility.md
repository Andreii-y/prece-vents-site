---
name: Event video compatibility
description: Browser compatibility rule for the Event Highlights media player.
---

The Event Highlights player should list a WebM (VP8/Opus) version of the event video before the original MP4 fallback.

**Why:** The preview browser cannot decode the supplied H.264/AAC MP4 even when it is served correctly, while the WebM conversion loads and renders normally.

**How to apply:** When the event video changes, regenerate its WebM equivalent, keep the original MP4 as a fallback source, and put the WebM `<source>` first.
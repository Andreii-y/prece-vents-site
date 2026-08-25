---
name: Event video compatibility
description: Browser compatibility rule for the Event Highlights media player.
---

The Event Highlights player should use the hosted YouTube embed when a YouTube recap video is supplied.

**Why:** The project previously needed a WebM fallback because the preview browser could not decode the supplied H.264/AAC MP4. A YouTube embed avoids that local codec limitation and provides the standard YouTube player.

**How to apply:** For future YouTube updates, preserve the `/embed/<video-id>` URL format and keep the responsive 16:9 iframe configuration.
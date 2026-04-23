## 2026-04-23 - Chat Messages ARIA Live Region
**Learning:** To ensure screen readers reliably announce asynchronous incoming messages dynamically appended to the DOM, an aria-live="polite" attribute must be applied to the chat messages container.
**Action:** Implemented a reusable accessibility pattern for this application by adding aria-live="polite" to #chat-messages.

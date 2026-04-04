## 2024-04-04 - Screen reader support for asynchronous chat messages
**Learning:** To ensure screen readers announce incoming chat messages reliably, a reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`).
**Action:** Always apply `aria-live="polite"` to containers where asynchronous text responses are injected into the DOM.

## 2024-05-14 - Screen reader support for async chat messages
**Learning:** The chat application updates asynchronously, which can be easily missed by screen readers. A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Ensure any future dynamic chat or logging containers also receive `aria-live="polite"` or `aria-live="assertive"` depending on urgency.

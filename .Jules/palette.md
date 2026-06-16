## 2024-06-16 - Screen Reader Reliability for Chat Messages
**Learning:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Always add `aria-live="polite"` to dynamic message container elements.

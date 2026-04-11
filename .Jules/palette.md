## 2024-04-11 - Adding aria-live to chat containers
**Learning:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Always apply `aria-live="polite"` to dynamically updated chat containers so screen reader users are notified when new messages arrive.

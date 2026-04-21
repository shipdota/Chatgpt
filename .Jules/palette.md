## 2024-04-21 - Accessible Chat Regions
**Learning:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Use `aria-live="polite"` on message containers to ensure asynchronous bot responses are read by screen readers.

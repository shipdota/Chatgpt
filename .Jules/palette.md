## 2026-06-10 - Add aria-live for asynchronous chat messages
**Learning:** For chat interfaces where messages are added asynchronously, using `aria-live="polite"` on the message container ensures screen readers reliably announce incoming messages to users.
**Action:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on dynamic chat message containers (e.g., `#chat-messages`).

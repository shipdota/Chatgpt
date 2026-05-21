## 2026-05-21 - Adding aria-live polite to async containers
**Learning:** For chat applications, adding `aria-live="polite"` directly to the container where asynchronous messages are injected (like `#chat-messages`) is a clean, reusable pattern to ensure screen readers reliably announce new messages as they arrive without disrupting current tasks.
**Action:** Always add `aria-live="polite"` to dynamically updated text containers like chat feeds or log outputs.

## 2026-06-05 - Accessible Chat Messages
**Learning:** Screen readers may miss dynamically added messages (like chat responses) if the container isn't explicitly marked as a live region.
**Action:** Apply `aria-live="polite"` to chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.

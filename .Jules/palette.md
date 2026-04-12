## 2024-05-24 - Screen Reader Support for Async Chat
**Learning:** Using `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) is a highly effective, reusable pattern to ensure screen readers reliably announce incoming asynchronous messages without interrupting the user.
**Action:** Always apply `aria-live="polite"` to dynamically updated chat containers or logs in our applications.

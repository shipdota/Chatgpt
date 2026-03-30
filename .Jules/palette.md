## 2024-05-24 - Dynamic Chat Accessibility
**Learning:** Dynamic chat containers need to be explicitly announced to screen readers.
**Action:** Always use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages without interrupting the user.

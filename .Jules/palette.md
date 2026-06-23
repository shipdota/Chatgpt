## 2026-06-23 - Async Chat Screen Reader Support
**Learning:** Screen readers often miss asynchronous incoming chat messages because they append to the DOM dynamically without page reloads.
**Action:** Always add `aria-live="polite"` to chat message containers (like `#chat-messages`) so new incoming messages are automatically announced.

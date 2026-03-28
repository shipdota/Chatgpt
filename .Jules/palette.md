## 2024-05-24 - Screen Reader Support for Asynchronous Messages
**Learning:** For dynamic chat applications where messages arrive asynchronously, screen readers may fail to announce new content to users, leading to a confusing experience where the interface seems unresponsive.
**Action:** Use `aria-live="polite"` on chat message containers (like `#chat-messages`) to ensure screen readers reliably announce incoming messages without interrupting the user's current task.

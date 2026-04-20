## 2024-05-18 - Async Chat Announcements
**Learning:** Screen readers won't announce dynamically appended chat messages in custom UI components without explicit configuration.
**Action:** Use `aria-live="polite"` on chat message container elements (like `#chat-messages`) to ensure asynchronous incoming messages are reliably announced without interrupting the user.

## 2024-06-25 - Asynchronous Chat Messages
**Learning:** To ensure screen readers reliably announce asynchronous incoming messages without interrupting the user, `aria-live="polite"` is a crucial and reusable pattern for the chat container in this application.
**Action:** Added `aria-live="polite"` to `#chat-messages`.
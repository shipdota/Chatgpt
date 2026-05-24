## 2026-05-24 - Screen Reader Support for Live Chat Messages
**Learning:** In chat applications, appending asynchronous DOM elements (like delayed bot responses) is not automatically announced by screen readers.
**Action:** Always apply `aria-live="polite"` to the chat message container (e.g., `#chat-messages`) to ensure screen readers reliably announce incoming asynchronous messages.

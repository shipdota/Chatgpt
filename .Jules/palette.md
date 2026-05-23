## 2024-05-23 - Screen reader support for asynchronous chat
**Learning:** Asynchronous message containers (like a chat interface) require `aria-live="polite"` so screen readers announce incoming messages when they are appended to the DOM.
**Action:** Always add `aria-live="polite"` to chat history containers to provide an accessible experience for screen reader users.

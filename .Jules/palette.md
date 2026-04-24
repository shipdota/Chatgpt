## 2026-04-24 - Screen Reader Support for Chat Interfaces
**Learning:** For dynamic chat applications, ensuring asynchronous incoming messages are read aloud by screen readers is a critical accessibility requirement that is easily overlooked.
**Action:** Always use `aria-live="polite"` on chat message containers (like `#chat-messages`) to ensure screen readers reliably announce new messages as they are added to the DOM.

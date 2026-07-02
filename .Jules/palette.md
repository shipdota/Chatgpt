## 2026-07-02 - Asynchronous Chat Accessibility
**Learning:** Screen readers fail to announce new chat messages dynamically appended to the DOM, leaving visually impaired users unaware of bot responses or their own sent messages.
**Action:** Apply `aria-live="polite"` to chat message containers (e.g., `#chat-messages`) to ensure all asynchronous DOM additions are reliably announced without interrupting the user.

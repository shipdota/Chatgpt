## 2026-07-08 - Added ARIA live region to Chat Messages Container
**Learning:** The chat interface asynchronously adds messages (like bot replies) to the DOM. A critical accessibility learning is that these dynamically added messages are not automatically announced by screen readers, making the app difficult or impossible to use for visually impaired users.
**Action:** Add `aria-live="polite"` to the `#chat-messages` container element. This ensures that screen readers will reliably announce new asynchronous messages as they arrive without abruptly interrupting the user's current flow.

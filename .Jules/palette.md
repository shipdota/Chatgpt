## 2026-05-26 - Accessible Asynchronous Chat Messages
**Learning:** For chat applications, simply appending elements to the DOM is insufficient for screen reader users. The `#chat-messages` container must explicitly communicate updates.
**Action:** Always apply `aria-live="polite"` to the chat message container so that incoming async messages are reliably and politely announced by screen readers without interrupting the user.

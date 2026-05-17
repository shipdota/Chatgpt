## 2024-05-17 - Asynchronous Chat Accessibility
**Learning:** Adding `aria-live="polite"` to a chat message container ensures screen readers automatically announce new incoming asynchronous messages without interrupting the user's current flow.
**Action:** Use `aria-live="polite"` on `#chat-messages` elements and similar dynamic text containers where new items are appended asynchronously.

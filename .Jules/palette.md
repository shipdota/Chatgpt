## 2026-07-05 - Asynchronous Chat Accessibility
**Learning:** Dynamic chat messages added asynchronously via DOM manipulation are not announced by screen readers by default, leading to a confusing experience for non-sighted users.
**Action:** Added `aria-live="polite"` to the chat message container (`#chat-messages`). This ensures that screen readers predictably and politely announce new incoming messages as they are injected, establishing a reusable a11y pattern for chat interfaces.

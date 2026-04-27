## 2026-04-27 - Accessible Chat Messages
**Learning:** Screen readers need a way to reliably announce asynchronous incoming messages without interrupting the user.
**Action:** Add `aria-live="polite"` to dynamic chat message containers like `#chat-messages` to ensure incoming responses are read out naturally when the screen reader is idle.

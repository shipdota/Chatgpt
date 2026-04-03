## 2024-04-03 - Accessible Chat Interfaces
**Learning:** Asynchronous chat messages need to be announced reliably to screen readers.
**Action:** Apply `aria-live="polite"` to chat message containers (e.g., `#chat-messages`) so that dynamically added bot responses are announced. Also, hide decorative SVGs in interactive buttons with `aria-hidden="true"`.

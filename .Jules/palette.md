## 2026-05-09 - Adding ARIA support for icon-only buttons and dynamic chat
**Learning:** The chat application relies on SVGs inside buttons and dynamic asynchronous updates to the chat log. Icon-only buttons lack names for screen readers, and dynamic chat updates might be missed.
**Action:** Used `aria-label` on the icon-only buttons (`#sidebar-toggle` and `#send-btn`), explicitly hid decorative `<svg>` tags with `aria-hidden="true"`, and used `aria-live="polite"` on the `#chat-messages` container to ensure screen readers reliably announce asynchronous incoming messages.

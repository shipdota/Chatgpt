## 2024-04-07 - Screen Reader Support for Chat Interfaces
**Learning:** Screen readers need explicit hints for dynamically updating chat interfaces and icon-only buttons.
**Action:** Always use `aria-live="polite"` on chat message containers (`#chat-messages`) and add `aria-hidden="true"` to decorative SVGs inside buttons. Add `aria-label` to all icon-only buttons and text areas.
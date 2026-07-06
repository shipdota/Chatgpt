## 2026-07-06 - Ensure Screen Readers Announce Dynamic Chat Messages
**Learning:** In a single-page chat application, dynamically added chat messages (both user and bot responses) can easily be missed by screen readers if the container doesn't announce DOM additions.
**Action:** Always add `aria-live="polite"` to the main message container (e.g., `#chat-messages`) in chat application patterns to ensure incoming messages are announced non-intrusively without shifting manual focus away from the input area.

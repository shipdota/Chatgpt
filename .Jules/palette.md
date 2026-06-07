
## 2026-06-07 - Accessible Chat Messages
**Learning:** Screen readers need help knowing when new chat messages appear dynamically without a page refresh.
**Action:** Always add `aria-live="polite"` to the container that holds the chat messages to ensure screen readers announce incoming messages.

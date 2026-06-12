## 2024-05-15 - Live Region for Chat Messages
**Learning:** Dynamic chat message containers without an `aria-live` attribute fail to announce incoming messages asynchronously to screen reader users, breaking core chat accessibility.
**Action:** Added `aria-live="polite"` to the `#chat-messages` container to ensure screen readers reliably announce new messages without interrupting the user. This is a reusable UX pattern for dynamic content in this design system.

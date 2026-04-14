## 2024-06-25 - Chat Accessibility Enhancements
**Learning:** Screen readers often struggle to announce dynamically added chat messages effectively, and icon-only buttons need explicit ARIA labels.
**Action:** Used `aria-live="polite"` on the `#chat-messages` container to ensure asynchronous incoming messages are announced. Added `aria-label` to icon-only buttons and explicitly hid decorative SVGs using `aria-hidden="true"` to prevent redundant/confusing announcements.

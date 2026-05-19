## 2026-05-19 - Screen Reader Support for Async Chat Messages
**Learning:** Screen readers may not announce new messages added dynamically to a chat container, leading to a poor accessibility experience for visually impaired users.
**Action:** Add `aria-live="polite"` to the `#chat-messages` container so that any DOM insertions (like new user or bot messages) are automatically read aloud by screen readers without disrupting the user.

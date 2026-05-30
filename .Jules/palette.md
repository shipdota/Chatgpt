## 2026-05-30 - Screen Reader Support for Async Chat Messages
**Learning:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Apply `aria-live="polite"` to dynamic message containers and ensure interactive elements have clear `aria-label` attributes and decorative icons are hidden with `aria-hidden="true"`.

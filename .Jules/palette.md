## 2024-05-24 - Chat History Screen Reader Accessibility
**Learning:** Chat message containers need specific ARIA roles to ensure asynchronous incoming messages are reliably announced by screen readers without stealing focus from the user's input area.
**Action:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`). Furthermore, always hide decorative SVG icons inside buttons using `aria-hidden="true"` to prevent redundant screen reader announcements.

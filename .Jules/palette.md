## 2024-10-24 - Chat Interface Accessibility
**Learning:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Applied `aria-live="polite"` to the main chat messages container, and added appropriate `aria-label` attributes to icon-only buttons (`#sidebar-toggle`, `#send-btn`) and `aria-hidden="true"` to decorative inner `<svg>` elements.

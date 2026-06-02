## 2024-11-20 - Screen Reader Support for Asynchronous Messages
**Learning:** A reusable accessibility pattern for this application is to use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce asynchronous incoming messages.
**Action:** Always apply `aria-live="polite"` to dynamic message feeds in this design system, and ensure all icon-only buttons include descriptive `aria-label` attributes and hide decorative SVG elements with `aria-hidden="true"`.

## 2026-05-20 - Dynamic Chat Messages Accessibility
**Learning:** Dynamic chat interfaces need proper ARIA live regions to ensure screen readers announce incoming messages asynchronously without the user losing focus.
**Action:** Use `aria-live="polite"` on message container elements (e.g., `#chat-messages`) in chat application design patterns.

## 2024-05-03 - Chat Interface Accessibility Patterns
**Learning:** Using `aria-live="polite"` on chat message containers ensures screen readers reliably announce asynchronous incoming messages without disrupting the user. Icon-only buttons in mobile headers and chat inputs require explicit `aria-label` attributes and `aria-hidden="true"` on inner SVGs to be accessible.
**Action:** Always apply `aria-live` to dynamic chat history containers and enforce ARIA labeling on all icon-centric interactive elements in chat interfaces.

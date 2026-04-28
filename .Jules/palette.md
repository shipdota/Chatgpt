## 2026-04-28 - Enhanced accessibility for chat UI
**Learning:** Using `aria-live="polite"` on dynamic chat containers (#chat-messages) ensures screen readers reliably announce new messages without interrupting the user. Explicitly hiding decorative SVGs with `aria-hidden="true"` within interactive elements removes redundancy for screen reader users.
**Action:** Apply this pattern to all future chat or dynamic feed interfaces to improve accessibility.

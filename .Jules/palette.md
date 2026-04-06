# Palette's Journal - Critical UX/A11y Learnings


## 2026-04-06 - Async Message Accessibility
**Learning:** In asynchronous chat interfaces, dynamically inserted messages may go unnoticed by screen readers unless explicitly marked.
**Action:** Apply `aria-live="polite"` to the chat message container (e.g., `#chat-messages`) to ensure screen readers reliably announce incoming bot responses.

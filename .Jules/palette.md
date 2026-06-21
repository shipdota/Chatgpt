## 2026-06-21 - Accessible Asynchronous Chat Messages
**Learning:** Adding `aria-live="polite"` on dynamic chat message containers is crucial for this chat UI design system to ensure screen readers announce incoming asynchronous messages.
**Action:** Always include `aria-live="polite"` on `#chat-messages` or similar message containers across the application.

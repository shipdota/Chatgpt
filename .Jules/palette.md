## 2026-04-25 - Chat Interface Accessibility
**Learning:** Dynamic chat message containers must use `aria-live="polite"` to ensure screen readers announce incoming asynchronous bot responses and user messages without interrupting the user.
**Action:** Apply `aria-live="polite"` to the primary message container element (`#chat-messages`) in chat interfaces. Also ensure interactive buttons with SVG icons have `aria-label` and the SVGs themselves have `aria-hidden="true"`.

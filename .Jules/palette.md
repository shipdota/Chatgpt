## 2026-05-29 - Adding aria-live to chat messages
**Learning:** For chat interfaces, using `aria-live="polite"` on the message container ensures screen readers reliably announce asynchronous incoming messages without interrupting the user.
**Action:** Always add `aria-live="polite"` to dynamic chat/log containers in this application.

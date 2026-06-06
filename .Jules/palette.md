## 2024-06-06 - Async Chat Message Announcements
**Learning:** Screen readers may miss new messages in asynchronous chat interfaces if the message container doesn't explicitly notify them.
**Action:** Use `aria-live="polite"` on the main chat container to ensure new messages are announced naturally without interrupting the user's current reading flow.

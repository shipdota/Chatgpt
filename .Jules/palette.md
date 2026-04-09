## 2024-05-24 - Added aria-live to chat container
**Learning:** For dynamic chat applications, screen readers often miss asynchronous message updates. Using `aria-live="polite"` on the main message container is a reliable pattern to ensure new messages are announced without interrupting the user.
**Action:** Always apply `aria-live="polite"` to message list containers in chat-like interfaces.

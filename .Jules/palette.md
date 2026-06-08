## 2024-03-20 - Add aria-live for Dynamic Chat Messages
**Learning:** For chat applications, incoming messages generated dynamically and appended to the DOM might not be noticed by screen readers unless explicitly marked.
**Action:** Adding `aria-live="polite"` to the chat message container `#chat-messages` ensures screen readers reliably announce asynchronous incoming messages.

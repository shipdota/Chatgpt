## 2026-04-19 - Add aria-live to chat messages container
**Learning:** For chat applications with asynchronous responses, setting `aria-live="polite"` on the message container ensures screen readers naturally announce newly appended messages without interrupting the user's current reading.
**Action:** Apply `aria-live="polite"` to `#chat-messages` to improve accessibility for screen reader users interacting with the chatbot.

## 2024-05-24 - Polite Live Regions for Chat
**Learning:** Using `aria-live="polite"` on the chat messages container (`#chat-messages`) is a clean and reusable pattern for this app to ensure screen readers naturally announce asynchronous incoming chat messages without interrupting the user's current reading flow.
**Action:** Apply this pattern whenever introducing dynamically loaded message threads or continuous feeds.

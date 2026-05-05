## 2026-05-05 - Adding aria-live to dynamic chat containers
**Learning:** The application updates the DOM asynchronously using setTimeout to simulate a backend response. Without an aria-live attribute on the #chat-messages container, screen readers will not announce the bot's incoming messages since they are not triggered by a direct user action on the container.
**Action:** Apply `aria-live="polite"` to any chat message container (#chat-messages) to ensure screen readers reliably announce asynchronous incoming messages.

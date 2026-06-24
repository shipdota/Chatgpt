## 2024-05-18 - Ensure screen reader reads asynchronous chats
**Learning:** Adding `aria-live="polite"` to chat message containers is an effective pattern to ensure that screen readers reliably announce asynchronous incoming messages dynamically added to the DOM.
**Action:** Always add `aria-live` attributes to dynamic chat interfaces.

## 2026-05-04 - Adding aria-live to Chat Containers
**Learning:** For chat applications, a reusable accessibility pattern is to use `aria-live="polite"` on the main chat message container to ensure screen readers reliably announce asynchronous incoming messages without interrupting the user.
**Action:** Apply `aria-live="polite"` to `#chat-messages` and consider this pattern for any future async message containers.

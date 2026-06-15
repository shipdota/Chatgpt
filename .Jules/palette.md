## 2026-06-15 - Adding accessibility to vanilla chat clone
**Learning:** The dynamic chat needs aria-live="polite" on the message container to announce messages. SVGs inside buttons must be explicitly hidden (aria-hidden="true") and the buttons must be explicitly labelled with aria-label.
**Action:** Apply aria-live="polite" to dynamic #chat-messages and ensure icon buttons have proper labels. Also toggle aria-expanded when the mobile sidebar opens/closes.

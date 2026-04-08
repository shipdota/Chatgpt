## 2024-04-08 - Accessible Chat Notifications
**Learning:** Asynchronous chat applications require `aria-live="polite"` on message containers to ensure screen readers reliably announce incoming messages. Without this, new bot responses update the visual state but remain invisible to assistive technologies until re-focused.
**Action:** Always apply `aria-live="polite"` (or appropriate live region attributes) to dynamically updating content areas like chat histories to ensure parity between visual and screen-reader experiences.

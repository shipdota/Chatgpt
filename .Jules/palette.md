## 2026-05-25 - Added ARIA live regions for async chat
**Learning:** `aria-live="polite"` is a highly reusable and standard accessibility pattern for chat message containers to ensure screen readers reliably announce asynchronous incoming messages dynamically appended via JavaScript.
**Action:** Use `aria-live="polite"` on `#chat-messages` container components going forward to ensure blind users stay synced with dynamically loading text.

## 2026-05-10 - Adding accessibility to async chat
**Learning:** The use of `aria-live="polite"` on the async chat messages ensures screen readers reliably announce incoming messages without interrupting the user.
**Action:** Add `aria-live="polite"` to containers handling real-time chat data, and apply `aria-hidden="true"` to inner SVG icons of buttons to prevent repetitive screen reader announcements.

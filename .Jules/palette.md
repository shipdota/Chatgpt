## 2026-03-24 - Add ARIA Labels to Icon-Only Controls
**Learning:** This application contained icon-only buttons (#sidebar-toggle, #send-btn) and a textarea without explicit labels, creating an accessibility barrier for screen readers. Using titles helps with hover tooltips as well.
**Action:** Add `aria-label` and `title` to icon-only buttons, and `aria-label` to inputs/textareas lacking visual labels, to ensure accessible control identification.

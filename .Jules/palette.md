## 2024-06-14 - Interactive Elements Accessibility
**Learning:** The application has a pattern of missing `aria-label` attributes on icon-only buttons (like the sidebar toggle and send buttons) and misses `aria-live="polite"` on dynamic chat message containers, which impacts screen reader users.
**Action:** Always ensure icon-only buttons receive an explicit `aria-label` and inner decorative SVGs have `aria-hidden="true"`. Use `aria-live="polite"` on chat containers to announce asynchronous messages.

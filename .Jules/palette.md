## 2026-03-12 - Missing ARIA Labels on Icon Buttons
**Learning:** The application's icon-only buttons (like sidebar toggle and send message) lack accessible names, making them invisible or confusing to screen reader users.
**Action:** Always ensure icon-only interactive elements have descriptive `aria-label` attributes to maintain accessibility, and pair them with `title` attributes for sighted users as tooltips.

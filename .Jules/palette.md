## 2024-05-18 - Missing ARIA Labels on Icon-only Buttons
**Learning:** Icon-only buttons without `aria-label` and `title` attributes are inaccessible to screen reader users and those needing tooltips, which is a common pattern in the app.
**Action:** Add `aria-label` and `title` to all icon-only buttons like `#sidebar-toggle` and `#send-btn`, and `aria-label` to inputs like `#message-input`.

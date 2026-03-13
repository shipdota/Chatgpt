## 2024-03-13 - Missing Accessible Names on Icon Buttons
**Learning:** Icon-only buttons in this vanilla HTML project (like sidebar toggle and send message) completely lack `aria-label`s or screen-reader text, rendering them unnavigable for assistive technologies.
**Action:** Always verify icon-only interactive elements have proper `aria-label` or visually hidden text attributes.

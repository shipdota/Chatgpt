## 2024-05-24 - Missing ARIA Labels on Icon-only Elements in Vanilla JS App
**Learning:** Found a pattern where interactive elements like buttons and textareas only relying on visual context (icons or placeholders) lack ARIA labels, making them inaccessible to screen readers. This is common in simpler vanilla JS setups without rigid linting or framework constraints.
**Action:** Always verify icon-only interactive elements and primary inputs have descriptive `aria-label` attributes to ensure keyboard and screen reader accessibility, even in simple vanilla JS applications.
## 2024-05-24 - Missing Focus Indicators for Keyboard Navigation
**Learning:** Found that custom-styled buttons and interactive containers often lack clear focus indicators, which are crucial for keyboard-only users. Default browser outlines are frequently overridden without providing alternatives.
**Action:** Use `:focus-visible` to apply focus styles only when navigating via keyboard (avoiding mouse clicks), and `:focus-within` for composite components like input containers.

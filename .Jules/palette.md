## 2026-06-22 - Added Accessibility Attributes to Chat Interface
**Learning:** For screen readers to reliably announce dynamic chat content, the container should use `aria-live="polite"`. Also, inner decorative SVGs within interactive buttons must be explicitly hidden with `aria-hidden="true"` to prevent redundant reading.
**Action:** Always add `aria-hidden="true"` to decorative `<svg>`s inside `<button>` tags. Always add `aria-live="polite"` to containers that receive asynchronous updates like chat histories.

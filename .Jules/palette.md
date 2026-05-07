## 2024-11-20 - Chat Application Accessibility Patterns
**Learning:** The chat application pattern of dynamically generating new message nodes requires `aria-live="polite"` on the container for screen readers to announce new bot responses reliably. Also, decorative and interactive SVG icons without explicit text need `aria-hidden="true"` and `aria-label` respectively to not break screen reader flow.
**Action:** Apply `aria-live="polite"` to dynamically updated chat containers and `aria-hidden="true"` to SVG elements within labeled icon buttons.

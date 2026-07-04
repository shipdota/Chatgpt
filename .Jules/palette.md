
## 2024-07-04 - Screen Reader Support for Chat UI
**Learning:** For dynamic chat applications, screen readers rely heavily on `aria-live` regions to announce new incoming asynchronous content, and decorative SVG elements inside interactive buttons (which have their own visual/text labels) clutter the screen reader's output if not explicitly hidden.
**Action:** Always add `aria-live="polite"` to dynamic message containers (e.g., `#chat-messages`) and use `aria-hidden="true"` to explicitly obscure decorative, non-semantic inner elements from assistive tech.

## 2026-05-31 - Adding accessibility attributes to chat interface
**Learning:** Found an accessibility issue pattern specific to this app's components: The chat message area did not announce new asynchronous messages, and icon-only buttons lacked aria-labels and hid decorative SVGs.
**Action:** A reusable UX pattern for this design system is using `aria-live="polite"` on dynamic chat containers and ensuring `aria-hidden="true"` on decorative SVGs inside `aria-label`'d interactive elements.

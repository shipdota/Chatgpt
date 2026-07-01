## 2026-07-01 - Adding accessibility tags to dynamic chat app elements
**Learning:** For dynamic chat UI, using `aria-live="polite"` on message containers ensures screen readers reliably announce incoming asynchronous messages. Icon-only buttons must be given an `aria-label` and their inner `<svg>` tags hidden with `aria-hidden="true"` to not confuse screen reader software.
**Action:** Always apply `aria-live` to chat regions and `aria-label`/`aria-hidden` pairing on icon buttons.

## 2024-05-24 - Accessibility improvements for chat interface
**Learning:** Dynamic chat applications require `aria-live="polite"` to correctly announce message additions, and decorative SVGs inside buttons must be explicitly hidden from screen readers.
**Action:** Added `aria-live` to the chat messages container, `aria-label` to buttons and inputs, and `aria-hidden` to SVGs to ensure a fully accessible chat experience.

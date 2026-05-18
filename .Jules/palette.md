## 2024-05-15 - Chat Accessibility Enhancements
**Learning:** Using `aria-live="polite"` on the main chat container reliably announces asynchronously arriving chat messages without interrupting the user. Decorative SVGs inside icon buttons must be explicitly hidden with `aria-hidden="true"` to prevent screen reader clutter.
**Action:** Standardize on applying `aria-live="polite"` to all dynamic message feeds and `aria-hidden="true"` for inner SVGs inside interactive elements like buttons.

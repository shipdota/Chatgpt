## 2024-05-24 - Accessibility for Asynchronous Chat Updates
**Learning:** Adding `aria-live="polite"` to dynamic chat containers ensures screen readers reliably announce incoming asynchronous messages without interrupting the user. Also, decorative inner elements like `<svg>` icons inside buttons should be hidden with `aria-hidden="true"`, while the buttons themselves need an `aria-label`.
**Action:** Always use `aria-live="polite"` on message containers for chat applications to support screen readers.

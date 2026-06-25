## 2024-06-25 - ARIA Attributes for Chat Interface
**Learning:** Using `aria-live="polite"` on chat message containers ensures screen readers reliably announce incoming dynamic messages without interrupting the user. Additionally, SVG icons inside interactive elements like buttons should be explicitly hidden using `aria-hidden="true"` to prevent screen readers from reading them as text, and icon-only buttons require `aria-label`s.
**Action:** Always add `aria-live` to dynamic content regions like chat histories, and apply `aria-hidden` to decorative SVGs within buttons.

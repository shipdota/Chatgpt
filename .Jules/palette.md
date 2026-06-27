## 2026-06-27 - Hiding Decorative Elements and Live Regions
**Learning:** For chat interfaces, adding aria-live="polite" to the chat container is crucial to announce new messages to screen readers. Also, SVG icons inside interactive elements (buttons) must be hidden with aria-hidden="true" and buttons should have clear aria-labels to provide context.
**Action:** Always verify that dynamic content regions have appropriate aria-live attributes and ensure icon-only buttons are fully accessible by combining aria-labels on the button and aria-hidden on the SVG.

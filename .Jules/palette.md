## 2026-06-09 - Chat Interface Accessibility
**Learning:** In chat applications, dynamic message containers must use aria-live="polite" so that screen readers automatically announce asynchronous incoming messages without interrupting the user. Additionally, interactive icon-only buttons often contain decorative SVG elements that can confuse screen readers if not explicitly hidden using aria-hidden="true".
**Action:** Always add aria-live="polite" to dynamically updated chat logs and ensure all icon-only buttons have explicit aria-labels while their inner SVGs are aria-hidden.

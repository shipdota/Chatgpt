## 2024-05-02 - Chat Interface Accessibility
**Learning:** For dynamic chat interfaces where responses load asynchronously, adding `aria-live="polite"` to the message container ensures screen readers announce incoming messages seamlessly. Additionally, decorative SVGs within interactive buttons must explicitly have `aria-hidden="true"` so screen readers don't attempt to read their contents, and icon-only buttons need `aria-label`s.
**Action:** Always use `aria-live="polite"` on chat containers and ensure all icon-only interactive elements follow the `aria-label` + `aria-hidden` SVG pattern.

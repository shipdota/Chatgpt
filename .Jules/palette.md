## 2026-06-11 - Adding accessibility to dynamic messaging
**Learning:** For async messaging interfaces like this clone, setting `aria-live="polite"` on the dynamic message container ensures screen readers correctly read incoming bot and user messages as they are rendered. Additionally, it's critical to set `aria-hidden="true"` on decorative icons inside functional buttons so they don't read out meaningless SVG info.
**Action:** Always wrap async dynamic text regions with `aria-live="polite"` or similar attributes and hide decorative interior SVGs when the button relies on `aria-label`.

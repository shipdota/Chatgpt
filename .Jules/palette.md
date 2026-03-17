## 2024-05-20 - Missing Accessible Names on Core Interactive SVGs
**Learning:** Core interactive elements (like sidebar toggles and send buttons) in this app rely heavily on inline SVGs without accessible names. This creates a barrier for screen reader users as they encounter interactive controls that announce no purpose.
**Action:** Always verify that buttons containing only icons have explicitly defined `aria-label` attributes to ensure they are accessible.

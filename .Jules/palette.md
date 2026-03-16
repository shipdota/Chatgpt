## 2024-11-06 - Missing ARIA Labels on Icon-Only Buttons and Inputs
**Learning:** Vanilla HTML/CSS apps often lack accessible components. Key elements like icon-only buttons (sidebar toggle, send message) and inputs without visible labels (like textareas) are frequently implemented without `aria-label`s, rendering them inaccessible to screen readers.
**Action:** Always verify and add `aria-label` attributes to icon-only buttons, SVGs that function as buttons, and inputs lacking visible `<label>` elements.

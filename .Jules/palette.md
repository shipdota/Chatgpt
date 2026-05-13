## 2026-05-13 - ARIA Labels for Icon-Only Buttons
**Learning:** The chat interface relied heavily on SVG icons without textual descriptions for interactive elements like the sidebar toggle and send button, making it inaccessible to screen readers.
**Action:** Always verify that icon-only interactive elements contain `aria-label` attributes and that the decorative inner SVGs use `aria-hidden="true"`.

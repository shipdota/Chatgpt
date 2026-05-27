## 2024-05-27 - Aria-live polite for dynamic message updates
**Learning:** Adding aria-live="polite" on dynamically updated containers is crucial to ensure screen readers announce newly appended items without forcing focus changes.
**Action:** Always use aria-live on elements like chat message containers that are updated asynchronously.

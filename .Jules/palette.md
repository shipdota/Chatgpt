## 2025-05-14 - Accessible Asynchronous Updates

**Learning:** Screen readers might not announce new messages added dynamically to a chat interface if the container is not properly marked.
**Action:** Use `aria-live="polite"` on chat message containers (e.g., `#chat-messages`) to ensure screen readers reliably announce incoming messages.

## 2025-05-14 - Responsive UI Verification

**Learning:** Playwright may fail when attempting to interact with elements that are in the DOM but hidden via CSS (e.g., in a mobile view on a desktop viewport).
**Action:** Verify attributes or use `state='attached'` for hidden elements instead of clicking them, or configure the browser context for the correct viewport.

## 2025-05-14 - Client-Side State Persistence

**Learning:** Browser localStorage is an effective way to persist simple client-side state like chat history without a backend.
**Action:** Use localStorage to store and retrieve chat sessions to maintain user context across page reloads.

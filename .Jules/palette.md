## 2024-06-29 - Async Chat Message Accessibility
**Learning:** When building custom chat interfaces with asynchronously loading message bubbles, screen readers often fail to announce incoming messages. Using `aria-live="polite"` on the parent container (like `#chat-messages`) is a clean pattern to ensure new children nodes are announced gracefully without interrupting the user.
**Action:** Add `aria-live="polite"` to any container that dynamically receives text content updates that the user needs to be aware of, but where immediate interruption is unnecessary.

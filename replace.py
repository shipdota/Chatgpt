with open("index.html", "r") as f:
    content = f.read()

replacements = {
    '<div class="chat-messages" id="chat-messages">': '<div class="chat-messages" id="chat-messages" aria-live="polite">',
    '<button id="sidebar-toggle" class="sidebar-toggle">': '<button id="sidebar-toggle" class="sidebar-toggle" aria-label="Toggle sidebar">',
    '<button id="send-btn" class="send-btn">': '<button id="send-btn" class="send-btn" aria-label="Send message">',
    '<textarea id="message-input" placeholder="Send a message..." rows="1"></textarea>': '<textarea id="message-input" placeholder="Send a message..." rows="1" aria-label="Message text"></textarea>',
    '<svg stroke="currentColor"': '<svg aria-hidden="true" stroke="currentColor"'
}

for old, new in replacements.items():
    content = content.replace(old, new)

with open("index.html", "w") as f:
    f.write(content)
print("Replacements applied")

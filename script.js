document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('message-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');
    const chatHistory = document.querySelector('.chat-history');
    const newChatBtn = document.querySelector('.new-chat-btn');

    let conversations = JSON.parse(localStorage.getItem('conversations')) || [];
    let currentConversationId = null;

    function saveConversations() {
        localStorage.setItem('conversations', JSON.stringify(conversations));
    }

    function renderChatHistory() {
        chatHistory.innerHTML = '';
        conversations.forEach(conv => {
            const item = document.createElement('div');
            item.className = 'history-item';
            if (conv.id === currentConversationId) {
                item.classList.add('active');
            }
            item.textContent = conv.title || 'New Chat';
            item.addEventListener('click', () => loadConversation(conv.id));
            chatHistory.appendChild(item);
        });
    }

    function loadConversation(id) {
        currentConversationId = id;
        renderChatHistory(); // Update active class
        chatMessages.innerHTML = '';

        const conv = conversations.find(c => c.id === id);
        if (conv && conv.messages) {
            conv.messages.forEach(msg => {
                const msgEl = createMessageElement(msg.text, msg.isUser);
                chatMessages.appendChild(msgEl);
            });
        }
        scrollToBottom();

        // On mobile, close sidebar after selecting
        if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove('open');
        }
    }

    if (newChatBtn) {
        newChatBtn.addEventListener('click', () => {
            currentConversationId = null;
            chatMessages.innerHTML = '';
            renderChatHistory(); // Clear active class

            // Add initial greeting for new chat
            setTimeout(() => {
                const greeting = createMessageElement("Hello! How can I help you today?", false);
                chatMessages.appendChild(greeting);
            }, 300);

            // On mobile, close sidebar
            if (window.innerWidth <= 768 && sidebar) {
                sidebar.classList.remove('open');
            }
        });
    }

    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value.trim().length > 0) {
            sendBtn.classList.add('active');
            sendBtn.style.color = '#fff';
            sendBtn.style.backgroundColor = '#10a37f';
        } else {
            sendBtn.classList.remove('active');
            sendBtn.style.color = 'var(--text-secondary)';
            sendBtn.style.backgroundColor = 'transparent';
        }
    });

    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 &&
            sidebar.classList.contains('open') &&
            !sidebar.contains(e.target) &&
            e.target !== sidebarToggle &&
            !sidebarToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });

    // Handle Enter key (Shift+Enter for newline)
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    sendBtn.addEventListener('click', sendMessage);

    function createMessageElement(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user' : 'bot');

        const innerDiv = document.createElement('div');
        innerDiv.classList.add('message-inner');

        const avatarDiv = document.createElement('div');
        avatarDiv.classList.add('avatar');
        avatarDiv.classList.add(isUser ? 'user-avatar' : 'bot-avatar');
        avatarDiv.textContent = isUser ? 'U' : 'GPT';

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');

        // Safe formatting to prevent XSS
        const lines = text.split('\n');
        lines.forEach((line) => {
            if (line) {
                const p = document.createElement('p');
                p.textContent = line;
                contentDiv.appendChild(p);
            } else {
                contentDiv.appendChild(document.createElement('br'));
            }
        });

        innerDiv.appendChild(avatarDiv);
        innerDiv.appendChild(contentDiv);
        messageDiv.appendChild(innerDiv);

        return messageDiv;
    }

    function scrollToBottom() {
        chatMessages.scrollTo({
            top: chatMessages.scrollHeight,
            behavior: 'smooth'
        });
    }

    // Mock response generation
    const mockResponses = [
        "That's an interesting question! Based on my knowledge base, I can tell you that...",
        "Here's a breakdown of what you asked about.",
        "Could you provide more context? I want to make sure I give you the most accurate answer.",
        "I understand. Here is a step-by-step guide to help you with that.",
        "That's a complex topic, but I'll do my best to simplify it for you.",
        "As an AI, I don't have personal feelings, but I can analyze this situation objectively.",
        "Let me know if you need any further clarification on this point."
    ];

    function generateResponse(userText) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
                resolve(`${randomResponse}\n\nYou asked about: "${userText}"`);
            }, 1000 + Math.random() * 2000); // 1-3 seconds delay for realism
        });
    }

    async function sendMessage() {
        const text = messageInput.value.trim();
        if (!text) return;

        // Create new conversation if none is active
        if (!currentConversationId) {
            currentConversationId = Date.now().toString();
            const newConv = {
                id: currentConversationId,
                title: text.length > 30 ? text.substring(0, 30) + '...' : text,
                messages: []
            };
            conversations.unshift(newConv);
            renderChatHistory();
        }

        const currentConv = conversations.find(c => c.id === currentConversationId);
        if (currentConv) {
            currentConv.messages.push({ text, isUser: true });
            saveConversations();
        }

        // Reset input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        sendBtn.classList.remove('active');
        sendBtn.style.color = 'var(--text-secondary)';
        sendBtn.style.backgroundColor = 'transparent';

        // Add user message
        const userMessageEl = createMessageElement(text, true);
        chatMessages.appendChild(userMessageEl);
        scrollToBottom();

        // Add loading indicator (optional enhancement)
        const loadingId = 'loading-' + Date.now();
        const botLoadingEl = createMessageElement("...", false);
        botLoadingEl.id = loadingId;
        botLoadingEl.style.opacity = '0.5';
        chatMessages.appendChild(botLoadingEl);
        scrollToBottom();

        // Simulate network request
        const botResponse = await generateResponse(text);

        if (currentConv) {
            currentConv.messages.push({ text: botResponse, isUser: false });
            saveConversations();
        }

        // Only update UI if we are still on the same conversation
        if (currentConv && currentConv.id === currentConversationId) {
            // Remove loading and add real response
            const loadingEl = document.getElementById(loadingId);
            if (loadingEl) {
                loadingEl.remove();
            }

            const botMessageEl = createMessageElement(botResponse, false);
            chatMessages.appendChild(botMessageEl);
            scrollToBottom();
        } else {
             // If we switched conversations, remove the loading element from the old DOM context if it's there
             const loadingEl = document.getElementById(loadingId);
             if (loadingEl) {
                 loadingEl.remove();
             }
        }
    }

    // Load initial chat history or greeting
    if (conversations.length > 0) {
        currentConversationId = conversations[0].id;
        renderChatHistory();
        loadConversation(currentConversationId);
    } else {
        setTimeout(() => {
            const greeting = createMessageElement("Hello! How can I help you today?", false);
            chatMessages.appendChild(greeting);
        }, 500);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('message-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');
    const chatHistoryContainer = document.querySelector('.chat-history');
    const newChatBtn = document.querySelector('.new-chat-btn');

    let chatHistory = [];
    let currentChatId = null;

    // Load from localStorage
    function loadChatHistory() {
        const saved = localStorage.getItem('chatHistory');
        if (saved) {
            try {
                chatHistory = JSON.parse(saved);
            } catch (e) {
                chatHistory = [];
            }
        }
    }

    // Save to localStorage
    function saveChatHistory() {
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }

    // Generate unique ID
    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Initialize application
    function init() {
        loadChatHistory();
        if (chatHistory.length > 0) {
            currentChatId = chatHistory[0].id;
        } else {
            currentChatId = generateId();
            chatHistory.push({ id: currentChatId, title: "New Chat", messages: [] });
            saveChatHistory();
        }
        renderSidebar();
        renderCurrentChat();
    }

    // Render sidebar chats
    function renderSidebar() {
        chatHistoryContainer.innerHTML = '';
        chatHistory.forEach(chat => {
            const chatItem = document.createElement('div');
            chatItem.classList.add('chat-item');
            if (chat.id === currentChatId) {
                chatItem.classList.add('active');
            }

            const titleSpan = document.createElement('span');
            titleSpan.classList.add('chat-title');
            titleSpan.textContent = chat.title || "New Chat";

            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-chat-btn');
            deleteBtn.innerHTML = '<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="icon" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';

            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteChat(chat.id);
            });

            chatItem.addEventListener('click', () => {
                switchChat(chat.id);
            });

            chatItem.appendChild(titleSpan);
            chatItem.appendChild(deleteBtn);
            chatHistoryContainer.appendChild(chatItem);
        });
    }

    function switchChat(id) {
        if (currentChatId === id) return;
        currentChatId = id;
        renderSidebar();
        renderCurrentChat();
    }

    function deleteChat(id) {
        chatHistory = chatHistory.filter(c => c.id !== id);
        if (chatHistory.length === 0) {
            currentChatId = generateId();
            chatHistory.push({ id: currentChatId, title: "New Chat", messages: [] });
        } else if (currentChatId === id) {
            currentChatId = chatHistory[0].id;
        }
        saveChatHistory();
        renderSidebar();
        renderCurrentChat();
    }

    function createNewChat() {
        currentChatId = generateId();
        chatHistory.unshift({ id: currentChatId, title: "New Chat", messages: [] });
        saveChatHistory();
        renderSidebar();
        renderCurrentChat();
    }

    newChatBtn.addEventListener('click', createNewChat);

    function renderCurrentChat() {
        chatMessages.innerHTML = '';
        const currentChat = chatHistory.find(c => c.id === currentChatId);
        if (currentChat && currentChat.messages.length > 0) {
            currentChat.messages.forEach(msg => {
                const msgEl = createMessageElement(msg.text, msg.isUser);
                chatMessages.appendChild(msgEl);
            });
        } else {
            const greeting = createMessageElement("Hello! How can I help you today?", false);
            chatMessages.appendChild(greeting);
        }
        scrollToBottom();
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

        // Reset input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        sendBtn.classList.remove('active');
        sendBtn.style.color = 'var(--text-secondary)';
        sendBtn.style.backgroundColor = 'transparent';

        const currentChat = chatHistory.find(c => c.id === currentChatId);

        // If it's the first message, rename the chat
        if (currentChat.messages.length === 0) {
            const words = text.split(' ').slice(0, 4).join(' ');
            currentChat.title = words + (text.split(' ').length > 4 ? '...' : '');
            renderSidebar();
        }

        // Add user message to state and DOM
        currentChat.messages.push({ text, isUser: true });
        saveChatHistory();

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

        // Remove loading and add real response
        const loadingEl = document.getElementById(loadingId);
        if (loadingEl) {
            loadingEl.remove();
        }

        currentChat.messages.push({ text: botResponse, isUser: false });
        saveChatHistory();

        const botMessageEl = createMessageElement(botResponse, false);
        chatMessages.appendChild(botMessageEl);
        scrollToBottom();
    }

    // Initialize application
    init();
});
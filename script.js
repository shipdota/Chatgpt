document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('message-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');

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

    // UX Quiz Logic
    const quizQuestions = [
        {
            question: "1. What does ARIA stand for?",
            answer: "Accessible Rich Internet Applications"
        },
        {
            question: "2. Which CSS property is used to hide an element from both the screen and screen readers?",
            answer: "display: none"
        },
        {
            question: "3. What is the recommended minimum touch target size for mobile devices (in pixels)?",
            answer: "44"
        }
    ];

    let quizState = {
        active: false,
        currentQuestion: 0,
        score: 0
    };

    function startQuiz() {
        // Clear chat and reset state
        chatMessages.innerHTML = '';
        quizState.active = true;
        quizState.currentQuestion = 0;
        quizState.score = 0;

        const welcomeMsg = createMessageElement("Welcome to the UX Quiz! 🎨\n\nI'll ask you 3 questions. Good luck!", false);
        chatMessages.appendChild(welcomeMsg);

        messageInput.disabled = true;
        setTimeout(() => {
            const firstQuestion = createMessageElement(quizQuestions[0].question, false);
            chatMessages.appendChild(firstQuestion);
            scrollToBottom();
            messageInput.disabled = false;
            messageInput.focus();
        }, 800);
    }

    function handleQuizAnswer(answer) {
        if (quizState.currentQuestion >= quizQuestions.length) return;

        const currentQ = quizQuestions[quizState.currentQuestion];
        const isCorrect = answer.toLowerCase().includes(currentQ.answer.toLowerCase());

        if (isCorrect) {
            quizState.score++;
            const feedback = createMessageElement("Correct! ✅", false);
            chatMessages.appendChild(feedback);
        } else {
            const feedback = createMessageElement(`Not quite. The correct answer was: ${currentQ.answer} ❌`, false);
            chatMessages.appendChild(feedback);
        }

        quizState.currentQuestion++;
        messageInput.disabled = true;

        setTimeout(() => {
            if (quizState.currentQuestion < quizQuestions.length) {
                const nextQuestion = createMessageElement(quizQuestions[quizState.currentQuestion].question, false);
                chatMessages.appendChild(nextQuestion);
                scrollToBottom();
                messageInput.disabled = false;
                messageInput.focus();
            } else {
                const finalMsg = createMessageElement(`Quiz finished! Your score: ${quizState.score}/${quizQuestions.length} 🏆`, false);
                chatMessages.appendChild(finalMsg);
                quizState.active = false;
                messageInput.disabled = false;
                messageInput.focus();
                scrollToBottom();
            }
        }, 800);
    }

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

        // Add user message
        const userMessageEl = createMessageElement(text, true);
        chatMessages.appendChild(userMessageEl);
        scrollToBottom();

        if (quizState.active) {
            handleQuizAnswer(text);
            return;
        }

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

        const botMessageEl = createMessageElement(botResponse, false);
        chatMessages.appendChild(botMessageEl);
        scrollToBottom();
    }

    // Quiz button listener
    document.addEventListener('click', (e) => {
        if (e.target.closest('#ux-quiz-btn')) {
            startQuiz();
        }
    });

    // Initial greeting
    setTimeout(() => {
        const greeting = createMessageElement("Hello! How can I help you today?", false);
        chatMessages.appendChild(greeting);
    }, 500);
});
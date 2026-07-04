//document.addEventListener('DOMContentLoaded', function() {
//    const chatbotButton = document.getElementById('chatbotButton');
//    const chatbotWindow = document.getElementById('chatbotWindow');
//    const closeButton = document.getElementById('closeButton');
//    const userInput = document.getElementById('userInput');
//    const sendButton = document.getElementById('sendButton');
//    const chatbotMessages = document.getElementById('chatbotMessages');
//
//    // Toggle chat window
//    chatbotButton.addEventListener('click', function() {
//        chatbotWindow.classList.toggle('active');
//    });
//
//    // Close chat window
//    closeButton.addEventListener('click', function() {
//        chatbotWindow.classList.remove('active');
//    });
//
//    // Send message on button click
//    sendButton.addEventListener('click', sendMessage);
//
//    // Send message on Enter key
//    userInput.addEventListener('keypress', function(e) {
//        if (e.key === 'Enter') {
//            sendMessage();
//        }
//    });
//
//    function sendMessage() {
//        const message = userInput.value.trim();
//        if (message === '') return;
//
//        // Add user message to chat
//        addMessage(message, 'user');
//        userInput.value = '';
//
//        // Call backend API
//        fetch('/api/chat', {
//            method: 'POST',
//            headers: {
//                'Content-Type': 'application/json',
//            },
//            body: JSON.stringify({ message: message })
//        })
//        .then(response => response.json())
//        .then(data => {
//            addMessage(data.reply, 'bot');
//        })
//        .catch(error => {
//            console.error('Error:', error);
//            addMessage("Sorry, I'm having trouble connecting to the server. Please try again later.", 'bot');
//        });
//    }
//
//    function addMessage(text, sender) {
//        const messageElement = document.createElement('div');
//        messageElement.classList.add(`${sender}-message`);
//        messageElement.textContent = text;
//        chatbotMessages.appendChild(messageElement);
//        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
//    }
//});
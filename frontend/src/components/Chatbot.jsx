
import { useState } from 'react';
import './Chatbot.css';

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState([
        {
            sender: 'bot',
            text: 'Hello! Welcome to Queen of Hope. 💜 I am your AI assistant. How can I help you today?'
        }
    ]);

    const sendMessage = async (e) => {
        e.preventDefault();

        if (!message.trim() || loading) {
            return;
        }

        const userMessage = message.trim();

        setMessages((previous) => [
            ...previous,
            { sender: 'user', text: userMessage }
        ]);

        setMessage('');
        setLoading(true);

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/chatbot/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message: userMessage
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || 'Unable to get a response.'
                );
            }

            setMessages((previous) => [
                ...previous,
                {
                    sender: 'bot',
                    text: data.reply
                }
            ]);

        } catch (error) {
            setMessages((previous) => [
                ...previous,
                {
                    sender: 'bot',
                    text: 'Sorry, I am having trouble connecting right now. Please try again later.'
                }
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="queen-chatbot">

            {/* Floating Chat Button */}
            <button
                className="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open Queen of Hope AI Assistant"
            >
                {isOpen ? '×' : '💬'}
                {!isOpen && <span>Ask Queen of Hope</span>}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="chatbot-window">

                    <div className="chatbot-header">
                        <div>
                            <h3>Queen of Hope</h3>
                            <p>AI Assistant</p>
                        </div>

                        <button
                            className="chatbot-close"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                        >
                            ×
                        </button>
                    </div>

                    <div className="chatbot-messages">

                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`chat-message ${item.sender}`}
                            >
                                {item.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="chat-message bot">
                                Queen of Hope is typing...
                            </div>
                        )}

                    </div>

                    <form
                        className="chatbot-input-area"
                        onSubmit={sendMessage}
                    >
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Ask us anything..."
                            disabled={loading}
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                        >
                            Send
                        </button>
                    </form>

                    <p className="chatbot-disclaimer">
                        AI-generated responses may not always be accurate.
                        Please do not share sensitive personal information.
                    </p>

                </div>
            )}

        </div>
    );
}

export default Chatbot;


import { useState } from 'react';
import {
    MessageCircle,
    X,
    Send,
    Bot,
    Sparkles
} from 'lucide-react';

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
                'https://queen-of-hope-backend.onrender.com/api/chatbot/',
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

            {!isOpen && (
                <button
                    type="button"
                    className="chatbot-toggle"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open Queen of Hope AI Assistant"
                    aria-expanded={isOpen}
                >
                    <MessageCircle size={25} />
                    <span>Ask Queen of Hope</span>
                    <span className="chatbot-toggle-indicator"></span>
                </button>
            )}

            {isOpen && (
                <section
                    className="chatbot-window"
                    aria-label="Queen of Hope AI Assistant"
                >
                    <header className="chatbot-header">

                        <div className="chatbot-header-brand">
                            <div className="chatbot-avatar">
                                <Bot size={25} />
                            </div>

                            <div className="chatbot-header-info">
                                <h3>Queen of Hope</h3>

                                <p>
                                    <span className="chatbot-online-dot"></span>
                                    AI Assistant
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="chatbot-close"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                        >
                            <X size={21} />
                        </button>

                    </header>

                    <div className="chatbot-welcome">
                        <div className="chatbot-welcome-icon">
                            <Sparkles size={17} />
                        </div>

                        <div>
                            <h4>We're here for you</h4>
                            <p>Ask a question and let's talk.</p>
                        </div>
                    </div>

                    <div
                        className="chatbot-messages"
                        aria-live="polite"
                        aria-relevant="additions"
                    >
                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`chat-message-wrapper ${item.sender}`}
                            >
                                {item.sender === 'bot' && (
                                    <div className="chat-message-avatar">
                                        <Bot size={17} />
                                    </div>
                                )}

                                <div className={`chat-message ${item.sender}`}>
                                    {item.text}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="chat-message-wrapper bot">
                                <div className="chat-message-avatar">
                                    <Bot size={17} />
                                </div>

                                <div className="chat-message bot chatbot-typing">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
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
                            placeholder="Type your message..."
                            aria-label="Type your message"
                            disabled={loading}
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                            aria-label="Send message"
                        >
                            <Send size={19} />
                        </button>
                    </form>

                    <p className="chatbot-disclaimer">
                        AI-generated responses may not always be accurate.
                        Please avoid sharing sensitive personal information.
                    </p>

                </section>
            )}

        </div>
    );
}

export default Chatbot;

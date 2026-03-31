import React, { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles, Bot, User, Loader2 } from "lucide-react";
import api from "../lib/api";

const AskAIPanel = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState([
        {
            role: "ai",
            text: "Hi! I'm **Pulse AI** 🤖✨\n\nI'm your intelligent assistant built right into PulseChat. Ask me anything — I can help with:\n\n• 💬 Chat tips & app features\n• 🌍 Translations & languages\n• 💻 Coding & tech questions\n• ✍️ Writing & editing\n• 🧠 General knowledge\n\nHow can I help you today?",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const panelRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = { role: "user", text: input.trim() };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            // Build history for context (last 10 messages)
            const history = [...messages.slice(-10), userMsg].map((m) => ({
                role: m.role,
                text: m.text,
            }));

            const { data } = await api.post("/ai/ask", {
                question: userMsg.text,
                history: history.slice(0, -1), // exclude current question from history
            });

            setMessages((prev) => [
                ...prev,
                { role: "ai", text: data.answer },
            ]);
        } catch (error) {
            console.error("AI Error:", error);
            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    text: "Sorry, I encountered an error. Please try again! 🔄",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const formatMessage = (text) => {
        // Simple markdown-like formatting
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code class="ai-code-inline">$1</code>')
            .replace(/\n/g, '<br/>');
    };

    if (!isOpen) return null;

    return (
        <div className="ask-ai-overlay" onClick={onClose}>
            <div
                ref={panelRef}
                className="ask-ai-panel"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="ask-ai-header">
                    <div className="ask-ai-header-left">
                        <div className="ask-ai-header-icon">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="ask-ai-title">Pulse AI</h2>
                            <p className="ask-ai-subtitle">Powered by Gemini</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="ask-ai-close-btn">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages */}
                <div className="ask-ai-messages">
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            className={`ask-ai-message ${msg.role === "user" ? "user" : "ai"}`}
                        >
                            <div className={`ask-ai-message-avatar ${msg.role}`}>
                                {msg.role === "user" ? (
                                    <User className="w-4 h-4" />
                                ) : (
                                    <Bot className="w-4 h-4" />
                                )}
                            </div>
                            <div className={`ask-ai-message-bubble ${msg.role}`}>
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: formatMessage(msg.text),
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="ask-ai-message ai">
                            <div className="ask-ai-message-avatar ai">
                                <Bot className="w-4 h-4" />
                            </div>
                            <div className="ask-ai-message-bubble ai">
                                <div className="ask-ai-typing">
                                    <div className="ask-ai-typing-dot" style={{ animationDelay: "0ms" }}></div>
                                    <div className="ask-ai-typing-dot" style={{ animationDelay: "150ms" }}></div>
                                    <div className="ask-ai-typing-dot" style={{ animationDelay: "300ms" }}></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="ask-ai-input-area">
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask Pulse AI anything..."
                        className="ask-ai-input"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || loading}
                        className="ask-ai-send-btn"
                    >
                        {loading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Send className="w-4 h-4" />
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AskAIPanel;

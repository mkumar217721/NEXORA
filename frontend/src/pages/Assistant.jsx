
import { useState, useRef, useEffect } from "react";
import {
  BrainCircuit,
  Send,
  User,
  Sparkles,
  Trash2,
} from "lucide-react";

function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! I am NEXORA AI Assistant. I can help you with your studies, programming concepts and academic questions. What would you like to learn today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const getDemoResponse = (question) => {
    const text = question.toLowerCase();

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey")
    ) {
      return "Hello! How can I help you with your learning today?";
    }

    if (
      text.includes("react") ||
      text.includes("javascript")
    ) {
      return "React is a JavaScript library used to build user interfaces. Its main concepts include components, props, state and hooks. Start by understanding functional components and useState.";
    }

    if (
      text.includes("python")
    ) {
      return "Python is a high-level programming language known for its readable syntax. Important concepts include variables, data types, conditions, loops, functions and object-oriented programming.";
    }

    if (
      text.includes("database") ||
      text.includes("mongodb")
    ) {
      return "A database stores and organizes information. MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents.";
    }

    if (
      text.includes("study") ||
      text.includes("exam")
    ) {
      return "Try this study strategy: divide your syllabus into small topics, study in focused sessions, practice questions regularly and revise what you learned at the end of each day.";
    }

    return "That's a useful question! I am currently running in demo mode. In the full NEXORA version, the AI service will generate detailed answers using an actual language model. For now, try asking about Python, React, JavaScript, databases or study planning.";
  };

  const sendMessage = () => {
    const question = input.trim();

    if (!question || loading) {
      return;
    }

    const userMessage = {
      role: "user",
      text: question,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");
    setLoading(true);

    // Demo response. Actual AI integration comes later.
    setTimeout(() => {
      const response = getDemoResponse(question);

      setMessages((previous) => [
        ...previous,
        {
          role: "bot",
          text: response,
        },
      ]);

      setLoading(false);
    }, 700);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "bot",
        text: "Chat cleared. What would you like to learn today?",
      },
    ]);
  };

  const suggestions = [
    "Explain React basics",
    "What is Python?",
    "How do databases work?",
    "Give me exam study tips",
  ];

  const askSuggestion = (question) => {
    setInput(question);
  };

  return (
    <div className="assistant-container">

      {/* HEADER */}
      <div className="assistant-header">
        <div
          className="feature-icon"
          style={{ margin: "0 auto 15px" }}
        >
          <BrainCircuit size={28} />
        </div>

        <div className="hero-badge">
          <Sparkles size={14} />
          NEXORA INTELLIGENCE
        </div>

        <h1>AI Learning Assistant</h1>

        <p>
          Ask questions, explore concepts and improve your learning.
        </p>
      </div>

      {/* CHAT BOX */}
      <div className="chat-box">

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}>
            <div className="activity-icon">
              <BrainCircuit size={20} />
            </div>

            <div>
              <h3 style={{ fontSize: "14px" }}>
                NEXORA AI
              </h3>

              <p style={{
                fontSize: "11px",
                color: "#0D9488",
                marginTop: "3px",
              }}>
                Demo mode
              </p>
            </div>
          </div>

          <button
            onClick={clearChat}
            title="Clear chat"
            aria-label="Clear chat"
            style={{
              border: "none",
              background: "#F1F5F9",
              padding: "9px",
              borderRadius: "9px",
              color: "#64748B",
            }}
          >
            <Trash2 size={17} />
          </button>
        </div>

        {/* MESSAGES */}
        <div className="chat-messages">

          {messages.map((message, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "9px",
                alignSelf:
                  message.role === "user"
                    ? "flex-end"
                    : "flex-start",
                maxWidth: "100%",
              }}
            >
              {message.role === "bot" && (
                <div className="activity-icon">
                  <BrainCircuit size={17} />
                </div>
              )}

              <div
                className={`chat-message ${
                  message.role === "user" ? "user" : "bot"
                }`}
              >
                {message.text}
              </div>

              {message.role === "user" && (
                <div
                  style={{
                    width: "35px",
                    height: "35px",
                    minWidth: "35px",
                    background: "#DBEAFE",
                    color: "#2563EB",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <User size={17} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="chat-message bot">
              NEXORA is thinking...
            </div>
          )}

          <div ref={messagesEndRef} />

        </div>

        {/* INPUT */}
        <div className="chat-input-area">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask NEXORA anything..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />

          <button
            className="chat-send-btn"
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            aria-label="Send message"
            style={{
              opacity:
                loading || !input.trim() ? 0.6 : 1,
            }}
          >
            <Send size={19} />
          </button>
        </div>

        <p style={{
          fontSize: "11px",
          color: "#94A3B8",
          marginTop: "12px",
          textAlign: "center",
        }}>
          NEXORA demo assistant · Responses are simulated
        </p>

      </div>

      {/* SUGGESTED QUESTIONS */}
      <div style={{ marginTop: "25px" }}>
        <h3 style={{
          fontSize: "14px",
          marginBottom: "13px",
        }}>
          Try asking
        </h3>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => askSuggestion(suggestion)}
              style={{
                background: "white",
                border: "1px solid #E5EAF2",
                borderRadius: "20px",
                padding: "10px 14px",
                color: "#2563EB",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Assistant;

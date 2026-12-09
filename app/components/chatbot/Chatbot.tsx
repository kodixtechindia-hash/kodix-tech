
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import "./Chatbot.css";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

const welcomeMessage: ChatMessage = {
  role: "assistant",
  text: "Hello! 👋 Welcome to KODIX Technologies. I'm KODIX AI. How can I help you today?",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    welcomeMessage,
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let id = localStorage.getItem("kodix_chat_session");

    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("kodix_chat_session", id);
    }

    setSessionId(id);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();

    const text = message.trim();

    if (!text || loading || !sessionId) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chatbot/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          message: text,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: data.answer },
      ]);

    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to connect. Please try again.";

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: errorMessage,
        },
      ]);

    } finally {
      setLoading(false);
    }
  }

  function handleSuggestion(text: string) {
    setMessage(text);
  }

  return (
    <div className="kodix-chatbot">

      {/* FLOATING BUTTON */}

     {/* {!open && (
  <button
    type="button"
    className="chatbot-launcher"
    onClick={() => {
      console.log("KODIX CHATBOT CLICKED");
      setOpen(true);
    }}
    aria-label="Open KODIX AI chatbot"
  >
    <span className="chatbot-launcher-icon">✦</span>
    <span className="chatbot-launcher-dot" />
  </button>
)} */}

<button
  type="button"
  className="chatbot-launcher"
  onClick={() => {
    alert("KODIX CHATBOT CLICKED");
    setOpen(true);
  }}
  aria-label="Open KODIX AI chatbot"
>
  <span className="chatbot-launcher-icon">✦</span>
  <span className="chatbot-launcher-dot" />
</button>

      {/* CHAT WINDOW */}

      {open && (
        <div className="chatbot-window">

          <div className="chatbot-header">
            <div className="chatbot-profile">
              <div className="chatbot-avatar">K</div>

              <div>
                <strong>KODIX AI</strong>
                <span>
                  <i /> Online assistant
                </span>
              </div>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          <div className="chatbot-messages">

            <div className="chatbot-date">
              Welcome to KODIX
            </div>

            {messages.map((item, index) => (
              <div
                key={index}
                className={`chatbot-message ${
                  item.role === "user" ? "user-message" : "bot-message"
                }`}
              >
                {item.role === "assistant" && (
                  <span className="message-avatar">K</span>
                )}

                <div className="message-bubble">
                  {item.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="chatbot-suggestions">
                <p>How can I help you?</p>

                {[
                  "I need a website",
                  "I want an e-commerce application",
                  "Tell me about AI solutions",
                  "I need a project quotation",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSuggestion(item)}
                  >
                    {item} <span>↗</span>
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="chatbot-message bot-message">
                <span className="message-avatar">K</span>

                <div className="message-bubble typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            className="chatbot-input-area"
            onSubmit={sendMessage}
          >
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask anything about KODIX..."
              maxLength={2000}
              disabled={loading}
              aria-label="Your message"
            />

            <button
              type="submit"
              disabled={!message.trim() || loading || !sessionId}
              aria-label="Send message"
            >
              ↗
            </button>
          </form>

          <div className="chatbot-footer">
            Powered by KODIX AI
          </div>
        </div>
      )}
    </div>
  );
}

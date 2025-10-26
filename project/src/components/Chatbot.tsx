import React, { useState, useRef, useEffect } from "react";
import { Send, X, Bot, User } from "lucide-react";
import { motion } from "framer-motion";

interface EntrepreneurshipChatbotProps {
  onClose: () => void;
}

interface Message {
  id: number;
  sender: "user" | "bot";
  text: string;
}

// This URL must match the port your server.js is running on
const CHATBOT_API_URL = "http://localhost:4000/api/chatbot";

export function EntrepreneurshipChatbot({ onClose }: EntrepreneurshipChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: "Hello! I'm your Entrepreneurship Assistant. Ask me anything about problem discovery, idea generation, business validation, or communication!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "" || isLoading) return;

    const userMessage: Message = { id: Date.now(), sender: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(CHATBOT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input.trim() }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      const data = await response.json();
      const botMessage: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: data.answer || "Sorry, I couldn't get a response from the AI.",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chatbot API Error:", error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: "Oops! I encountered an error. Please check the server connection and API key.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const MessageBubble = ({ message }: { message: Message }) => {
    const isBot = message.sender === "bot";
    return (
      <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-3`}>
        <div
          className={`flex items-start max-w-xs md:max-w-md ${
            isBot ? "flex-row" : "flex-row-reverse"
          }`}
        >
          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700">
            {isBot ? <Bot size={18} /> : <User size={18} />}
          </div>
          <div
            className={`mx-2 p-3 rounded-xl shadow-md ${
              isBot
                ? "bg-blue-100 text-gray-800 rounded-tl-none"
                : "bg-green-500 text-white rounded-tr-none"
            }`}
          >
            <p className="whitespace-pre-wrap">{message.text}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      className="fixed bottom-4 right-4 z-50 w-full max-w-sm md:max-w-md bg-white rounded-lg shadow-2xl flex flex-col h-[500px]"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
    >
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white rounded-t-lg">
        <h3 className="font-bold text-lg">Entrepreneurship Chatbot</h3>
        <button onClick={onClose} className="p-1 hover:bg-blue-700 rounded-full">
          <X size={20} />
        </button>
      </div>
      <div className="flex-grow overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="p-3 bg-blue-100 text-gray-800 rounded-xl rounded-tl-none">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          className="flex-grow border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="ml-2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          disabled={isLoading}
        >
          <Send size={24} />
        </button>
      </form>
    </motion.div>
  );
}

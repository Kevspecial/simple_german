import React, { useState } from "react";
import { useChat } from "@/hooks/useChat";
import { MessageBubble } from "./MessageBubble";

export const ChatWindow = ({ context }: { context: any }) => {
  const { messages, sendMessage, isLoading, scrollRef } = useChat();
  const [input, setInput] = useState("");

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const text = input;
    setInput("");
    await sendMessage(text, context);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-950">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-60 py-20">
            <div className="text-5xl">🇩🇪</div>
            <p className="text-gray-500 max-w-xs">
              Your tutor is ready. Start the lesson by introducing yourself or asking a question!
            </p>
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 md:p-6 border-t dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type in German..."
            className="flex-1 p-3 rounded-xl border dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:bg-gray-400 transition-all shadow-sm"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white rounded-full animate-bounce" />
                <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
              </div>
            ) : "Send"}
          </button>
        </div>
      </form>
    </div>
  );
};


  return (
    <div className="flex flex-col h-screen max-h-screen bg-white dark:bg-gray-950">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            Start your lesson by sending a message!
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
        <div className="flex gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your response in German..."
            className="flex-1 p-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            {isLoading ? "..." : "Send"}
          </button>
        </div>
      </form>
    </div>
  );
};

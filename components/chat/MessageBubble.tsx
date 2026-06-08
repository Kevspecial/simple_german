import React from "react";
import { Message } from "@/hooks/useChat";

export const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === "user";
  
  // Simple markdown-like bold highlighting for German words
  const renderContent = (text: string) => {
    return text.split(/(\*\*.*?\*\*)/g).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <span key={i} className="bg-yellow-100 dark:bg-yellow-900/30 px-1 rounded">{part.slice(2, -2)}</span>;
      }
      return part;
    });
  };

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div className={`max-w-[80%] p-3 rounded-lg ${
        isUser 
          ? "bg-blue-600 text-white rounded-tr-none" 
          : "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-none"
      }`}>
        <div className="text-sm leading-relaxed">
          {renderContent(message.content)}
        </div>
      </div>
    </div>
  );
};

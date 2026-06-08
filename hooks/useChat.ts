import { useState, useRef, useEffect } from "react";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
};

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (text: string, context: {
    lessonId: string;
    level: string;
    lessonTitle: string;
    lessonObjective: string;
  }) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    const apiMessages = messages.map(m => ({ role: m.role, content: m.content }));
    apiMessages.push({ role: "user", content: text });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          ...context,
        }),
      });

      if (!response.ok) throw new Error("Chat API failed");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      
      if (!reader) throw new Error("No reader available");

      let assistantMsgId = `msg-${Date.now()}`;
      let accumulatedContent = "";

      setMessages((prev) => [
        ...prev,
        { id: assistantMsgId, role: "assistant", content: "", timestamp: Date.now() },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedContent += chunk;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId ? { ...m, content: accumulatedContent } : m
          )
        );
      }

      // After stream completes, check for vocabulary items
      await extractAndSaveVocab(accumulatedContent);

    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const extractAndSaveVocab = async (text: string) => {
    const vocabRegex = /\[VOCAB:({.*?})\]/g;
    const matches = [...text.matchAll(vocabRegex)];
    
    if (matches.length === 0) return;

    for (const match of matches) {
      try {
        const vocabData = JSON.parse(match[1]);
        await fetch("/api/vocabulary", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(vocabData),
        });
      } catch (e) {
        console.error("Failed to save vocab item:", e);
      }
    }
  };

  return { messages, sendMessage, isLoading, scrollRef };
}

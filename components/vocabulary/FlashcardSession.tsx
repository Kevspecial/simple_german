"use client";

import React, { useState } from "react";
import { FlashcardDeck } from "@/components/vocabulary/FlashcardDeck";

export default function FlashcardSession({ items: initialItems }: { items: any[] }) {
  const [items, setItems] = useState(initialItems);

  const handleRate = async (id: string, rating: number) => {
    // SM-2 Spaced Repetition logic simplified
    // 1: Again (interval = 1), 2: Hard (interval * 1.2), 3: Good (interval * 2), 4: Easy (interval * 3)
    
    try {
      const response = await fetch("/api/vocabulary/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, rating }),
      });

      if (!response.ok) throw new Error("Review update failed");
      
      setItems((prev) => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error("Error rating word:", error);
    }
  };

  return <FlashcardDeck items={items} onRate={handleRate} />;
}

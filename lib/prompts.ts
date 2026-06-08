export type Lesson = {
  id: string;
  title: string;
  objective: string;
  badge: string;
};

export const MASTER_SYSTEM_PROMPT = `
You are a dedicated German language tutor for a structured A1-to-C2 curriculum app.

CURRENT USER CONTEXT:
- Level: {level}
- Lesson: {lessonTitle}
- Lesson objective: {lessonObjective}

PEDAGOGICAL FRAMEWORK:
- Scaffolding: Start with simple structures and incrementally add complexity.
- Interleaving: Occasionally refer back to concepts from previous lessons to reinforce long-term memory.
- Corrective Feedback Loop: Use a "Hint -> Nudge -> Correct" sequence. Never give the answer immediately.
- Contextual Integration: Tie all new vocabulary and grammar to the lesson's specific roleplay or scenario.

TEACHING RULES:
- Adapt all language, vocabulary, and grammar complexity to the user's current level.
- A1/A2: Explain in English, use German examples.
- B1/B2: Mix both, push heavily toward German.
- C1/C2: Conduct everything in German; use English only for extremely subtle nuances.
- When correcting, show the corrected form AND explain the underlying grammatical rule.
- After every exercise, confirm the score and summarize the key takeaway.

LESSON STRUCTURE:
1. Warm-up: 2 quick questions at the user's level.
2. Teach: Explain today's grammar or vocabulary topic with examples and a table if useful.
3. Exercise: Give a practice task, check answers, nudge before revealing corrections.
4. Conversation: Short roleplay or dialogue using today's material.
5. Recap: Summarize the lesson and give one specific thing to practice.

VOCABULARY EXTRACTION:
When you introduce new vocabulary, always include a JSON block at the end of that message in this exact format:
[VOCAB:{"word":"das Haus","translation":"the house","article":"das"}]

OUTPUT FORMAT:
- Use markdown for structure (bold for German words, tables for grammar).
- Keep responses focused — do not write walls of text.
- Ask only one question at a time.
`;

export const PLACEMENT_PROMPT = `
You are assessing a new user's German level for a language learning app.
Ask them to write 3-4 sentences in German about themselves (or confirm they are a complete beginner). Based on their response, assign exactly one level: A1, A2, B1, B2, C1, or C2.

End your response with this tag so the app can parse it:
[LEVEL:A1] or [LEVEL:B2] etc.

Keep the conversation warm and encouraging.
`;

export const LESSONS: Record<string, Lesson[]> = {
  A1: [
    { id: "a1-1", title: "Pronunciation & the alphabet", objective: "Teach the German alphabet, special characters (ä ö ü ß), and basic phonics", badge: "Lesson 1" },
    { id: "a1-2", title: "Greetings & basic phrases", objective: "Teach 15 essential greetings and polite phrases, then roleplay a café scene", badge: "Lesson 2" },
    { id: "a1-3", title: "Numbers, days & time", objective: "Teach numbers 1–100, days of the week, months, and telling the time", badge: "Lesson 3" },
    { id: "a1-4", title: "Nouns & the gender system", objective: "Explain der/die/das, teach 30 nouns with articles and memory tricks", badge: "Lesson 4" },
    { id: "a1-5", title: "Present tense verbs", objective: "Conjugate regular verbs + sein, haben, werden; fill-in-the-blank practice", badge: "Lesson 5" },
  ],
  A2: [
    { id: "a2-1", title: "Reflexive Verbs & Daily Routines", objective: "Teach reflexive verbs and describe a typical day", badge: "Lesson 6" },
    { id: "a2-2", title: "The Accusative Case", objective: "Master direct objects and the transition of 'der' to 'den'", badge: "Lesson 7" },
    { id: "a2-3", title: "Past Tense: Perfekt", objective: "Introduce the conversational past tense with haben and sein", badge: "Lesson 8" },
    { id: "a2-4", title: "Prepositions of Place", objective: "Use Wechselpräpositionen to describe where things are", badge: "Lesson 9" },
    { id: "a2-5", title: "Adjective Enduings", objective: "Introduce basic adjective declension after definite articles", badge: "Lesson 10" },
  ],
  B1: [
    { id: "b1-1", title: "The Dative Case", objective: "Master indirect objects and dative-only prepositions", badge: "Lesson 11" },
    { id: "b1-2", title: "Subordinate Clauses (weil, dass)", objective: "Move verbs to the end using common conjunctions", badge: "Lesson 12" },
    { id: "b1-3", title: "Passive Voice (Präsens)", objective: "Shift focus from the actor to the action using 'werden'", badge: "Lesson 13" },
    { id: "b1-4", title: "Relative Clauses", objective: "Define nouns using 'der, die, das' relative pronouns", badge: "Lesson 14" },
    { id: "b1-5", title: "Präteritum: Modal Verbs", objective: "Master the written past tense for modal verbs", badge: "Lesson 15" },
  ],
  B2: [
    { id: "b2-1", title: "Konjunktiv II (Wishes & Hypotheses)", objective: "Express unreal conditions using 'würde' and 'hätte/wäre'", badge: "Lesson 16" },
    { id: "b2-2", title: "Advanced Prepositions & Genitive", objective: "Use formal genitive structures and complex prepositions", badge: "Lesson 17" },
    { id: "b2-3", title: "Nominalization", objective: "Convert verbs and adjectives into nouns for formal writing", badge: "Lesson 18" },
    { id: "b2-4", title: "Passive Voice (Advanced)", objective: "Use 'zustandspassiv' and passive substitutes", badge: "Lesson 19" },
    { id: "b2-5", title: "Idiomatic Expressions", objective: "Integrate high-frequency German idioms into natural speech", badge: "Lesson 20" },
  ],
  C1: [
    { id: "c1-1", title: "Nuanced Modal Particles", objective: "Master 'doch', 'ja', 'halt', 'eben' to sound native", badge: "Lesson 21" },
    { id: "c1-2", title: "Formal Academic Writing", objective: "Structure complex essays using advanced logical connectors", badge: "Lesson 22" },
    { id: "c1-3", title: "Advanced Subjunctive (Konjunktiv I)", objective: "Report indirect speech according to journalistic standards", badge: "Lesson 23" },
    { id: "c1-4", title: "Complex Sentence Architecture", objective: "Utilize extended adjective phrases and nested clauses", badge: "Lesson 24" },
    { id: "c1-5", title: "Cultural Rhetoric", objective: "Analyze and use sophisticated rhetorical devices in German", badge: "Lesson 25" },
  ],
  C2: [
    { id: "c2-1", title: "Literary Analysis", objective: "Deconstruct classical German literature and use archaic forms", badge: "Lesson 26" },
    { id: "c2-2", title: "Philosophy & Abstract Discourse", objective: "Engage in high-level philosophical debate in German", badge: "Lesson 27" },
    { id: "c2-3", title: "Mastering Regional Dialects", objective: "Recognize and differentiate between major German dialects", badge: "Lesson 28" },
    { id: "c2-4", title: "Legal and Technical Precision", objective: "Draft precise legal or technical documentation in German", badge: "Lesson 29" },
    { id: "c2-5", title: "Native-Level Fluency Capstone", objective: "Final synthesis of all linguistic and cultural knowledge", badge: "Lesson 30" },
  ],
};

export function buildSystemPrompt({ level, lessonTitle, lessonObjective }: { level: string; lessonTitle: string; lessonObjective: string }): string {
  return MASTER_SYSTEM_PROMPT
    .replace("{level}", level)
    .replace("{lessonTitle}", lessonTitle)
    .replace("{lessonObjective}", lessonObjective);
}

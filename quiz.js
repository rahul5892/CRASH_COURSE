// quiz.js
const QuizEngine = (() => {
    const CONFIG = {
        API_KEY: process.env.OPENROUTER_API_KEY || "YOUR_API_KEY_HERE", 
        MODEL: "google/gemini-2.5-flash",    
        BASE_URL: "https://openrouter.ai/api/v1/chat/completions"
    };

    /**
     * Generates a batch array of questions based on a topic or entire course.
     * @param {string} topicName - The subject matter
     * @param {number} count - Number of questions required (3 or 10)
     */
    const generateQuizBatch = async (topicName, count = 3) => {
        const prompt = `You are an educational LMS testing server. Create a multiple-choice quiz testing knowledge on the technical topic: "${topicName}". 
        Generate exactly ${count} highly technical multiple-choice questions.
        Return ONLY a clean JSON array containing objects matching the schema below. Do not use markdown format wraps (like \`\`\`json).
        
        Strict Array Schema target format:
        [
            {
                "question": "Clear question text?",
                "options": ["Choice A", "Choice B", "Choice C", "Choice D"],
                "answer": 0
            }
        ]
        Where "answer" represents the 0-indexed position of the correct option string array slot.`;

        try {
            const response = await fetch(CONFIG.BASE_URL, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${CONFIG.API_KEY}`,
                    "Content-Type": "application/json",
                    "HTTP-Referer": window.location.origin,
                    "X-Title": "Udemock Quiz Engine"
                },
                body: JSON.stringify({
                    model: CONFIG.MODEL,
                    messages: [{ role: "user", content: prompt }],
                    response_format: { type: "json_object" } 
                })
            });

            if (!response.ok) throw new Error("API Connection Failed");
            
            const data = await response.json();
            let rawContent = data.choices[0].message.content.trim();
            
            // Clean up accidental markdown wrappers if the model ignores the json system flag
            if (rawContent.startsWith("```")) {
                rawContent = rawContent.replace(/^```json/, "").replace(/```$/, "").trim();
            }

            const parsed = JSON.parse(rawContent);
            return Array.isArray(parsed) ? parsed : (parsed.questions || [parsed]);
            
        } catch (error) {
            console.error("Quiz Generation Failed, triggering fallback system:", error);
            // Fallback array system matching the targeted index length configuration
            const fallbackList = [];
            for (let i = 0; i < count; i++) {
                fallbackList.push({
                    question: `Concept Check #${i + 1}: Which engineering design principle best optimizes operations related to "${topicName}"?`,
                    options: ["Linear performance fallback", "Algorithmic abstraction scalability", "Loose baseline dependency mapping", "Localized spatial memory caching"],
                    answer: 1
                });
            }
            return fallbackList;
        }
    };

    return { generateQuizBatch };
})();
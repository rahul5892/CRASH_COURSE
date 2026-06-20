const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Crash Course API is running' });
});

// API Proxy for OpenRouter Quiz Engine
app.post('/api/quiz/generate', async (req, res) => {
    try {
        const { topic, count = 3 } = req.body;
        
        if (!topic) {
            return res.status(400).json({ error: 'Topic is required' });
        }

        const prompt = `You are an educational LMS testing server. Create a multiple-choice quiz testing knowledge on the technical topic: "${topic}". 
        Generate exactly ${count} highly technical multiple-choice questions.
        Return ONLY a clean JSON array containing objects matching this exact schema:
        [
          {
            "question": "What is...",
            "options": ["A", "B", "C", "D"],
            "correct": 0,
            "explanation": "The answer is A because..."
          }
        ]`;

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'google/gemini-2.5-flash',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    'HTTP-Referer': process.env.REFERER_URL || 'https://crash-course.onrender.com',
                    'X-Title': 'Crash Course'
                }
            }
        );

        const content = response.data.choices[0].message.content;
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        const quiz = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

        res.json({ success: true, quiz });
    } catch (error) {
        console.error('Quiz generation error:', error.message);
        res.status(500).json({ 
            error: 'Failed to generate quiz', 
            message: error.message 
        });
    }
});

// Serve index.html for all other routes (SPA fallback)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Crash Course API running on port ${PORT}`);
    console.log(`📡 API Endpoint: http://localhost:${PORT}/api/quiz/generate`);
});

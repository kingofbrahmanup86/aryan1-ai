
import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = process.env.PORT || 3000;

const __dirname = path.dirname(
  fileURLToPath(import.meta.url)
);

app.use(express.json({ limit: '1mb' }));

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, message } = req.body || {};

    const chatMessages = Array.isArray(messages)
      ? messages
      : message
        ? [{ role: 'user', content: message }]
        : [];

    if (!chatMessages.length) {
      return res.status(400).json({
        error: 'Please enter a message.'
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'AI API key is not configured.'
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      instructions: 'You are ARYAN AI, a friendly and intelligent AI assistant. Reply in the language used by the user. Support Hindi and English.',
      input: chatMessages.slice(-16).map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content || '').slice(0, 6000)
      }))
    });

    res.json({
      reply: response.output_text || 'No response received.'
    });

  } catch (error) {
    console.error('AI Error:', error);

    res.status(500).json({
      error: 'AI service error. Please try again.'
    });
  }
});

app.listen(PORT, () => {
  console.log('ARYAN AI is running on port ' + PORT);
});

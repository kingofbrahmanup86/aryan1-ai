import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Please send a message.' });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'AI is not connected yet. Add your API key to the .env file.' });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const safeMessages = messages.slice(-16).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content ?? '').slice(0, 6000)
    }));
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      instructions: 'You are Aryan AI, a friendly, helpful assistant. Reply naturally in the language used by the user, especially Hindi/Hinglish when appropriate. Be honest about uncertainty and never claim to have performed actions you have not performed.',
      input: safeMessages
    });
    res.json({ reply: response.output_text || 'I could not generate a response.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong while contacting the AI service.' });
  }
});

app.listen(port, () => console.log(`Aryan AI running at http://localhost:${port}`));

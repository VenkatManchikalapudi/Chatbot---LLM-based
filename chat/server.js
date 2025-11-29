import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

const openaiApiKey = process.env.OPENAI_API_KEY;
const client =
  openaiApiKey &&
  new OpenAI({
    apiKey: openaiApiKey,
  });

app.use(cors());
app.use(express.json());

// Serve static files (front-end chat UI)
app.use(express.static(__dirname));

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Missing message' });
    }

    if (!client) {
      return res
        .status(500)
        .json({ error: 'OPENAI_API_KEY not configured on the server.' });
    }

    // Build a simple conversation for the model
    const messages = [
      {
        role: 'system',
        content:
          'You are a concise, friendly chat assistant embedded in a small demo web chat UI.',
      },
      ...history.map((turn) =>
        turn.from === 'user'
          ? { role: 'user', content: String(turn.text || '') }
          : { role: 'assistant', content: String(turn.text || '') }
      ),
      { role: 'user', content: message },
    ];

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 200,
    });

    const reply =
      response.choices?.[0]?.message?.content?.trim() ||
      "I'm not sure what to say right now.";

    res.json({ reply });
  } catch (err) {
    console.error('Error in /api/chat', err);
    res.status(500).json({ error: 'Error generating reply' });
  }
});

app.listen(port, () => {
  console.log(`Chat server listening on http://localhost:${port}`);
});



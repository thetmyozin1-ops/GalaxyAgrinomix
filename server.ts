import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Initialize server-side Gemini client with required telemetry header
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    });
  });

  // Server-side AI Tutor endpoint using @google/genai Interactions API
  app.post('/api/tutor', async (req, res) => {
    try {
      const { question, language, moduleTitle, lessonTitle, lessonContent, history } = req.body ?? {};
      if (!question || typeof question !== 'string' || !question.trim()) {
        res.status(400).json({ error: 'Question is required.', code: 'BAD_REQUEST' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'AI Tutor service is not configured on this server. Curated offline study guidance is available.',
          code: 'KEY_UNAVAILABLE',
          offlineFallbackAvailable: true,
        });
        return;
      }

      const langLabel = language === 'mm' ? 'Myanmar (Unicode Burmese script)' : 'English';
      const systemInstruction = [
        'You are the Senior Agronomy Instructor at Galaxy Agrinomix.',
        `Respond clearly and concisely in ${langLabel}.`,
        'Ground advice in established FAO, IRRI, IRAC, FRAC, and HRAC agricultural science.',
        'Keep responses practical for field agricultural technicians (2 to 4 short paragraphs or crisp bullet points).',
        'For pesticide questions, always emphasize safe PPE, label rates, pre-harvest intervals (PHI), and Mode of Action rotation.',
        moduleTitle ? `Current Module: ${String(moduleTitle).slice(0, 200)}` : '',
        lessonTitle ? `Current Lesson: ${String(lessonTitle).slice(0, 200)}` : '',
        lessonContent ? `Lesson Context: ${String(lessonContent).slice(0, 2500)}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const trimmedHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .filter(
              (m): m is { role: 'user' | 'assistant'; text: string } =>
                Boolean(m) && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string'
            )
        : [];

      const historyPrompt = trimmedHistory
        .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.text.slice(0, 600)}`)
        .join('\n\n');

      const fullPrompt = historyPrompt
        ? `${historyPrompt}\n\nStudent: ${question.trim().slice(0, 1200)}`
        : question.trim().slice(0, 1200);

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: fullPrompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'The AI Tutor returned an empty response. Please try again.',
          code: 'EMPTY_RESPONSE',
          offlineFallbackAvailable: true,
        });
        return;
      }

      res.json({ reply, model: 'gemini-helium', source: 'live' });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Unexpected server error.';
      const statusCode =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 502;
      res.status(statusCode >= 400 && statusCode < 600 ? statusCode : 502).json({
        error: errorMessage,
        code: 'UPSTREAM_ERROR',
        offlineFallbackAvailable: true,
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Galaxy Agrinomix server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

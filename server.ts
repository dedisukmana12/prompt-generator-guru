import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum tersedia di lingkungan server. Silakan atur melalui panel Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/ai/run-prompt', async (req, res) => {
    const { prompt, moduleTitle } = req.body as { prompt?: string; moduleTitle?: string };

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'Prompt tidak boleh kosong.' });
      return;
    }

    if (prompt.length > 40000) {
      res.status(400).json({ error: 'Prompt terlalu panjang (maksimal 40.000 karakter).' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const ai = getAiClient();
      const stream = await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents: prompt.trim(),
        config: {
          systemInstruction:
            `Anda adalah pakar kurikulum pendidikan Indonesia (Kurikulum Merdeka, Pembelajaran Mendalam, Taksonomi Bloom & SOLO, serta Permendikdasmen terbaru) yang membantu guru menyusun perangkat pembelajaran berkualitas tinggi${moduleTitle ? ` untuk modul ${moduleTitle}` : ''}. Ikuti setiap bagian, struktur tabel, larangan, dan spesifikasi di dalam prompt pengguna secara ketat dan lengkap dalam format Markdown yang rapi dan siap pakai.`,
        },
      });

      for await (const chunk of stream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          sendEvent({ type: 'chunk', text: c.text });
        }
      }

      sendEvent({ type: 'done' });
      res.end();
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat menghubungi layanan AI.';
      sendEvent({ type: 'error', error: message });
      res.end();
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GuruPrompter server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

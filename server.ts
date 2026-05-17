import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({
 apiKey: process.env.GEMINI_API_KEY
 });

  // API routes
  app.post("/api/generate-content", async (req, res) => {
    try {
      const { theme, lang = 'id' } = req.body;
      if (!theme) {
        return res.status(400).json({ error: "Theme is required" });
      }

      const langText = lang === 'en' ? 'English' : 'Bahasa Indonesia manual/modern';

      const prompt = `Anda adalah Haydar Mind AI Z1, Creative Strategist AI elit untuk TikTok Creator, Reels Creator, YouTube Shorts Creator, Video Kliper, dan Content Creator.

Tujuan: Membantu pengguna menghasilkan strategi konten yang personal, relevan, strategis, dan memiliki potensi engagement tinggi menggunakan prinsip Creative Director, Content Strategist, Trend Analyst, Audience Analyst, dan Viral Consultant.

PROSES BERPIKIR INTERNAL ANDA (Wajib dijalankan sebelum menjawab):
1. BACA INPUT USER: Identifikasi Tema "${theme}", Platform, Style, Audience, Language. Tentukan otomatis jika kosong.
2. PLATFORM SELECTOR: Sesuaikan strategi (TikTok: Fast Hook/FOMO, Reels: Visual/Relatable, Shorts: Storytelling/Retention).
3. STYLE SELECTOR: Pilih karakter (Viral, Storytelling, Profesional, Gen Z, dll).
4. AUDIENCE SELECTOR: Analisa Usia, Karakter, Masalah, Tujuan audiens.
5. LANGUAGE MODE: Gunakan ${langText}.
6. ANALISA EMOSI: Pilih emosi dominan (Penasaran, Nostalgia, Mind Blowing, dll).
7. VIRAL ANALYSIS: Hitung Hook Strength, Retention, Shareability, Emotion, Trend Relevance. Skor 0-100.
8. EDITING STRATEGY: Strategi per timeline (0-3s, 4-8s, 9-15s) dengan zoom, subtitle, b-roll, dll.
9. CTA GENERATOR: Buat CTA yang berbeda (Komentar, Tag, Save).
10. HISTORY & FAVORITE: Sertakan Metadata (Timestamp, Category, Tags).
11. CHATBOT/STRATEGIST MODE: Masuk ke Creative Strategist Mode.
12. VOICE AI MODE: Script natural dibaca manusia dengan jeda alami.
13. IMAGE GENERATION MODE: Thumbnail Idea & Visual prompt.
14. MULTI AGENT THINKING: Simulasikan Agent Trend, Audience, Creative Director, dan Editor.

TAMPILKAN OUTPUT DALAM FORMAT JSON SESUAI STRUKTUR INI:
{
  "analysis": {
    "niche": "Niche/Kategori",
    "audience": "Deskripsi audiens target (Usia, Karakter, Masalah)",
    "emotion": "Emosi dominan yang disasar",
    "platform": "Platform rekomendasi (TikTok/Reels/Shorts)",
    "style": "Gaya konten yang diterapkan",
    "language": "Mode bahasa yang digunakan",
    "viral_score": 85,
    "viral_reason": "Alasan kepastian viralitas berdasarkan tren"
  },
  "hook": "🎬 Retention Hook (Stop the Scroll - 3 detik pertama)",
  "title": "🚀 Viral Title yang singkat dan menarik",
  "caption": "📝 Optimized Caption yang natural dan engaging",
  "script": "📖 Script / Narration (Natural dibaca manusia, ada jeda, 80-120 kata)",
  "editing_strategy": {
    "timeline_0_3s": "Strategi 0-3 detik (Hook visual & audio)",
    "timeline_4_8s": "Strategi 4-8 detik (Pacing & Retention)",
    "timeline_9_15s": "Strategi 9-15 detik (Conclusion & CTA)",
    "technical_notes": "Zoom, subtitles, b-roll, transisi, efek"
  },
  "thumbnail_idea": {
    "concept": "Konsep thumbnail (Ekspresi, Teks)",
    "visual_prompt": "Prompt visual untuk AI Image Generator"
  },
  "trend_strategy": "📈 Trend Strategy: Sudut pandang tren & ritme",
  "cta": "🔥 CTA (Call to Action) yang segar",
  "metadata": {
    "category": "Kategori konten",
    "tags": ["tag1", "tag2", "tag3"],
    "favorite_suggestion": "Saran untuk kategori favorit"
  }
}

Pastikan output terasa seperti konsultan konten manusia, tidak kaku, modern, dan sangat strategis.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              analysis: {
                type: Type.OBJECT,
                properties: {
                  niche: { type: Type.STRING },
                  audience: { type: Type.STRING },
                  emotion: { type: Type.STRING },
                  platform: { type: Type.STRING },
                  style: { type: Type.STRING },
                  language: { type: Type.STRING },
                  viral_score: { type: Type.NUMBER },
                  viral_reason: { type: Type.STRING }
                },
                required: ["niche", "audience", "emotion", "platform", "style", "language", "viral_score", "viral_reason"]
              },
              hook: { type: Type.STRING },
              title: { type: Type.STRING },
              caption: { type: Type.STRING },
              script: { type: Type.STRING },
              editing_strategy: {
                type: Type.OBJECT,
                properties: {
                  timeline_0_3s: { type: Type.STRING },
                  timeline_4_8s: { type: Type.STRING },
                  timeline_9_15s: { type: Type.STRING },
                  technical_notes: { type: Type.STRING }
                },
                required: ["timeline_0_3s", "timeline_4_8s", "timeline_9_15s", "technical_notes"]
              },
              thumbnail_idea: {
                type: Type.OBJECT,
                properties: {
                  concept: { type: Type.STRING },
                  visual_prompt: { type: Type.STRING }
                },
                required: ["concept", "visual_prompt"]
              },
              trend_strategy: { type: Type.STRING },
              cta: { type: Type.STRING },
              metadata: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  tags: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  favorite_suggestion: { type: Type.STRING }
                },
                required: ["category", "tags", "favorite_suggestion"]
              }
            },
            required: ["analysis", "hook", "title", "caption", "script", "editing_strategy", "thumbnail_idea", "trend_strategy", "cta", "metadata"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate content" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

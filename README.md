# Moonshot AI Clone — Viral Talking-Head Video Repurposer

An AI-powered, browser-based short-form video auto-editor built with **Next.js 14**, **Remotion**, **Tailwind CSS**, and **Speech-to-Text / LLM processing**, replicating the workflow of **MakeMoonshot.co**.

---

## 🚀 Key Features

1. **Transcript-First Video Editing:**
   - Word-level timestamps synchronized with video playback.
   - Click any word to jump/seek the video player.
   - Click the cut/scissors icon on any word to trim out that video segment directly from text.

2. **1-Click AI Auto-Edit:**
   - Auto-detects key hook moments and applies **Dynamic Camera Punch Zooms** (1.18x – 1.25x).
   - Injects contextual **Stock B-Roll Video Overlays** based on spoken concepts.
   - Triggers dynamic sound effects ("Whoosh", "Pop").

3. **Auto-Silence & Filler Word Removal:**
   - Detects dead air pauses (> 0.4s) and filler words ("um", "uh", "you know", "matlab") and removes them with 1 click.

4. **Kinetic Caption Presets:**
   - **Hormozi Pop:** High-impact bold typography with bouncing yellow/green active word highlights and drop shadow.
   - **Minimal Clean:** Modern sans-serif typography with semi-transparent blurred background pills.
   - **Behind-The-Person:** Depth 3D effect simulating captions placed behind the creator silhouette.
   - **Cyber Neon:** Glowing cyan and magenta neon style.
   - Customizable font size, colors, words-per-batch (1, 2, or 3 words), and position (top, middle, bottom).

5. **Multi-Format Export:**
   - High-quality 1080x1920 9:16 Shorts/Reels/TikTok MP4 rendering.
   - `.SRT` Subtitle file download.
   - Full timeline `.JSON` data download.
   - Copy clean transcript script to clipboard.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18
- **Video Engine:** Remotion + @remotion/player
- **Styling:** Tailwind CSS + Lucide Icons
- **Transcription Pipeline:** Whisper (Groq / OpenAI) word timestamps
- **Stock Footage:** Curated royalty-free video library + Pexels API integration

---

## 🏃 Quick Start

To run the application locally:

```bash
cd "C:\Users\Rahul sharma\.gemini\antigravity\scratch\moonshot-ai-clone"
npm run dev
```

Then open your browser and navigate to:
```
http://localhost:3000
```

---

## 🔑 Optional API Keys

To enable live speech-to-text on your own uploaded videos:
Create a `.env.local` file:
```env
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_or_groq_api_key
NEXT_PUBLIC_PEXELS_API_KEY=your_pexels_api_key
```
*(By default, the app runs offline with high-precision demo transcripts, stock footage, and auto-editing so you can use it immediately without any API keys).*

# Moonshot AI — Android APK Build Guide

This project is configured with **Capacitor** and a **mobile-first bottom-tab UI** so you can package it as an Android APK.

## Option 1: Live Server APK (Recommended for Auto-Captions)
Because auto-captioning uses local **FFmpeg + Whisper** on your PC/server (`/api/transcribe`), pointing the APK to your running Next.js server gives full offline/LAN transcription:

1. Find your PC's Wi-Fi IP (`ipconfig` -> IPv4 Address, e.g. `192.168.1.5`).
2. Start the server on all interfaces:
   ```powershell
   npx next dev -H 0.0.0.0 -p 3000
   ```
3. In `capacitor.config.ts`, uncomment `url: 'http://192.168.1.5:3000'` (with your IP).
4. Add Android platform & open Android Studio:
   ```powershell
   npx cap add android
   npx cap sync android
   npx cap open android
   ```
5. In **Android Studio**: **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.

## Option 2: Standalone Static APK + Custom Server URL
1. In `next.config.mjs`, add `output: 'export'` temporarily (note: remove `/api/transcribe` or deploy backend separately).
2. Run `npm run build` then `npx cap sync android`.
3. Inside the app's **AI Tools -> APK Transcription Server URL**, enter your backend URL (`http://<PC-IP>:3000`).

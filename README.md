# Noor Ringtone Studio

An elegant Next.js web experience that spotlights a handcrafted Islamic mobile ringtone inspired by the reverent cadence of the adhan.

## 🚀 Quickstart

```bash
npm install
npm run dev
# open http://localhost:3000
```

## 🧱 Tech Stack

- Next.js 14 (App Router) with React 18
- Tailwind CSS for styling
- Custom audio synthesis rendered to `public/noor-ringtone.wav`

## 📂 Key Paths

- `app/page.tsx` – landing page layout and content
- `components/AudioPlayer.tsx` – waveform visualizer, playback controls, download link
- `public/noor-ringtone.wav` – AI-generated adhan-inspired ringtone

## 📦 Scripts

- `npm run dev` – start development server
- `npm run build` – production build
- `npm run start` – serve production build
- `npm run lint` – lint source files

## 📲 Using the Ringtone

1. Visit the site and press **Download Ringtone**.
2. On mobile, long-press the button to save to files.
3. Apply the WAV file as your call, alarm, or notification tone.

## 📝 Notes

The audio asset is generated procedurally using layered sine waves, subtle vibrato, and echo to deliver a calming, uplifting melody suitable for reflective moments.

*This README was automatically generated and can be customized to better fit your project's specific needs.*

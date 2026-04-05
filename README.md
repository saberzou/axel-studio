# Axel Studio Dashboard

A minimal Next.js dashboard for reviewing and publishing marketing content across platforms.

## Features

- Project-based organization (each campaign/client is a project)
- Platform mockup cards that preview how content looks on each platform
- Copy-to-clipboard per card
- Strategy view per project
- Image preview and download
- Status tracking (draft → approved → published)
- Simple auth (NextAuth with email/password)
- Bilingual content display (EN/CN toggle)

## Tech Stack

- Next.js 15 (App Router)
- Tailwind CSS
- NextAuth.js for authentication
- Local JSON files for data (no database needed initially)
- Deployed on Vercel

## Data Structure

Projects are defined as JSON files in a `data/projects/` directory:

```json
{
  "id": "arcane-skull",
  "name": "Arcane Skull",
  "client": "Arcane Skull",
  "status": "active",
  "created": "2026-04-05",
  "brand": {
    "name": "Arcane Skull",
    "tagline": "Ancient wisdom, carved in stone",
    "colors": { "primary": "#1a1a1a", "secondary": "#c9a96e", "accent": "#f5f0eb" },
    "voice": ["mystical", "warm", "artisan"]
  },
  "content": [
    {
      "id": "tiktok-launch-01",
      "platform": "tiktok",
      "type": "post",
      "status": "draft",
      "en": { "text": "Which skull chose you? 💀✨ Point at the screen...", "charCount": 52 },
      "cn": { "text": "哪个水晶骷髅选择了你？💀✨ 指向屏幕...", "charCount": 20 },
      "image": "assets/tiktok-launch-01.png",
      "pillar": "Intention, not impulse",
      "notes": "Pair with video of 3 skulls, viewer picks one"
    }
  ],
  "strategy": {
    "summary": "...",
    "audiences": [...],
    "positioning": "...",
    "channels": [...]
  }
}
```

# Mainstreetfy

Mainstreetfy is an educational, Spotify-style music interface recreation built with React, TypeScript, Vite, CSS, Lucide icons, and AI-assisted development. It focuses on a polished desktop experience, a purpose-built mobile layout, and one synchronized HTML5 audio player—all without a backend or external services.

All album art and brand elements are original CSS-generated compositions. No copyrighted music or third-party artwork is distributed with the project.

## Screenshots

### Desktop

_Screenshot coming soon._

### Mobile Home

_Screenshot coming soon._

### Mobile Player

_Screenshot coming soon._

## Running locally

```bash
npm install
npm run dev
```

Open the local address shown in your terminal.

## Adding your own song

1. Obtain an audio file that you have permission to use.
2. Rename it to `demo-track.mp3`.
3. Place it inside `public/audio/`.
4. Restart the development server if necessary.

The player expects the file at `public/audio/demo-track.mp3`. Everything inside `public/audio/` is intentionally ignored by Git except `.gitkeep`, so your licensed or personal audio will not be committed accidentally. When no file is present, Mainstreetfy continues to work and shows a helpful message if Play is pressed.

## What works

- Shared play/pause state across desktop, mini-player, and full-screen mobile player
- Current time, duration, and seeking
- Desktop volume and mute controls
- Responsive desktop, tablet, and phone layouts
- Full-screen immersive mobile Now Playing view
- Friendly toast messages for demo-only controls

## Project structure

- `app/components/` — the responsive UI and player surfaces
- `app/context/` — the single global audio player
- `app/data/` — mock music and playlist content
- `app/globals.css` — theme tokens, desktop styling, and mobile breakpoints
- `public/audio/` — local-only demo audio location

## Disclaimer

Mainstreetfy is an independent educational project inspired by modern music streaming interfaces. It is not affiliated with, endorsed by, or sponsored by Spotify. Spotify is a trademark of its respective owner. No Spotify assets or copyrighted audio are distributed with this project.

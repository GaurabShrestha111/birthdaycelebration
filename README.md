# SAYA — A Universe Made Just For You

A cinematic, interactive, romantic birthday website created by **Gaurab Shrestha** exclusively for **Saya Gurung** — **31 December 2026**.

---

## Project Structure

```text
saya birthday project/
├── index.html            # Complete story chapters, intro, lightbox & music player
├── css/
│   ├── style.css         # Core design system, atmospheres, 3D cake & stationery
│   ├── animations.css    # Keyframes, petals, butterflies, candle flicker & motion
│   └── responsive.css    # Mobile-first refinements (phone, tablet, laptop, wide)
├── js/
│   ├── config.js         # ★ Single place to edit names, dates, messages, photos & songs
│   ├── animations.js     # Starfield, real-time 3D crystal heart, petals & fireworks
│   ├── gallery.js        # Polaroid scrapbook, live photo preview & swipe lightbox
│   ├── music.js          # Built-in Starlight Music Box + custom MP3/audio uploader
│   ├── interactions.js   # Intro scenes, cake wish, flip cards, letter typing & finale
│   └── main.js           # Config hydration, countdown & bootstrap
├── assets/
│   ├── images/           # Place your real couple/portrait photographs here
│   ├── music/            # Place legally obtained MP3/M4A/WAV files here
│   ├── fonts/            # Optional offline font files
│   └── icons/favicon.svg # Rose-gold star & heart favicon
└── README.md
```

---

## Quick Checklist — What to Personalize Before Sending

All personal text, photos, songs, and timeline dates live in **`js/config.js`**.
No fake memories or fake photographs were invented.

### 1. Your Real Photographs & Videos (Already Integrated!)
All media inside the project folder was inspected, SHA-256 deduplicated, and integrated automatically while preserving every original WhatsApp file untouched in the root folder:
- **22 unique photographs** copied cleanly into `assets/images/saya-01.jpeg` … `saya-22.jpeg` (8 exact duplicates automatically skipped).
- **6 unique videos** copied cleanly into `assets/videos/saya-video-01.mp4` … `saya-video-06.mp4` (3 exact duplicates skipped), with crisp JPEG poster thumbnails in `assets/videos/posters/poster-01.jpg` … `poster-06.jpg`.
- **Smile chapter backdrop:** currently set to `assets/images/saya-01.jpeg` inside `js/config.js` → `smile.backgroundPhoto`. Swap it anytime to whichever photo shows her favourite smile, or set `""` for the ambient glow.
- **Customize captions:** edit any photo or video caption/note inside `js/config.js` → `memories.items` or `videos.items`. You can also click any photo caption inside the fullscreen viewer to preview edits live.

### 2. Fill In Your Two-Year Timeline
Open `js/config.js` → `timeline.milestones` and replace the four placeholder entries:
- **The day we met**
- **Our first conversation**
- **A favourite memory**
- **A special moment**

Change `isPlaceholder: true` to `isPlaceholder: false` once you add your real note so the subtle "Placeholder · Edit in config.js" badge disappears automatically.

### 3. Add Your Preferred Songs (Legally Obtained Files Only)
The player includes a **built-in original ambient "Starlight Music Box"** synthesized live via Web Audio API so music works immediately with zero downloads or copyright issues.

To add **I Will Always Love You** and **A Thousand Years**:
1. Place legally obtained audio files at:
   - `assets/music/i-will-always-love-you.mp3`
   - `assets/music/a-thousand-years.mp3`
2. Or test/play any MP3/M4A/WAV directly via **+ Add Song** inside the floating Music Player.

### 4. Edit Any Message, Name, or Language
Every heading, Nepali message, reason card, love letter paragraph, signature, and finale line can be edited cleanly in `js/config.js`. Visitors can also toggle **EN / नेपाली** in the floating navigation bar to reveal companion Nepali subtitles across chapters.

---

## Testing Locally

You can double-click `index.html` directly (classic deferred scripts are used so it works offline without ES module CORS errors), or serve it locally:

```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

---

## Deploying Online (Share a Link with Saya)

### Option A: Netlify (Easiest — Drag & Drop)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the entire `saya birthday project` folder onto the page.
3. Netlify publishes an instant HTTPS URL you can share on her phone (or rename it in Site Settings).

### Option B: Vercel
1. Install Vercel CLI (`npm i -g vercel`) or connect a GitHub repository at [vercel.com](https://vercel.com).
2. Select **Other** (static site — no build command, output directory `.`).
3. Deploy and share the HTTPS link.

### Option C: GitHub Pages
1. Create a new GitHub repository and push the contents of this folder to the `main` branch.
   - *Tip: Keep the repo **private** until you're ready, or remove personal photos/audio you prefer not to publish publicly.*
2. Go to **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

---

## Built With Care & Performance in Mind

- Zero heavy external JS frameworks — loads quickly even on mobile data.
- Real-time 3D faceted rose-quartz crystal heart rendered natively on high-DPI canvas with drag rotation & orbiting stardust.
- Sculpted 3D CSS multi-tier birthday cake with animated candle flames, smoke wisps, confetti & fireworks.
- Full keyboard navigation, ARIA labels, contrast-checked typography, and `prefers-reduced-motion` support.
- No autoplay audio — music only begins after user interaction.

Made with love by **Gaurab Shrestha** for **Saya Gurung** — *31 December 2026*.

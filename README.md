# Prathamesh & Sayali Wedding Invitation

A responsive, bilingual digital wedding invitation built with Vite and plain JavaScript.

## Run locally

```bash
npm install
npm run dev
```

## Edit invitation details

Update the Marathi and English copy, venue, address, countdown, and calendar event in `src/main.js`. Replace the licensed background track at `assets/wedding-music.mp3` if needed.

Build the production site with `npm run build`.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static site whenever a commit is pushed to `main`. For a public repository, choose **Settings → Pages → GitHub Actions** if GitHub prompts for a publishing source. The site will be available at `https://<owner>.github.io/<repository>/`.

The music attempts to play on page load. Browsers may require visitors to press the music button before audible playback starts.
# Aneena & Bibin — Wedding Invitation, Storybook Cinematic Edition (v3.1)

React 19 + Vite, optimized for static hosting on GitHub Pages. No backend, paid API, AI service or external font CDN is needed for the normal site. The shared guest-reaction feature has an optional separate backend.

## Local development

Use Node.js 22 LTS or newer.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. The opening cover attempts to start the original instrumental immediately. Browsers can block audible autoplay; the first tap, **Tap to play music**, or **Open invitation** unlocks playback. The music toggle respects a deliberate pause.

## Display configuration

Open **`src/display.config.js`**.

```js
export const display = {
  hidePhotos: true,
  showMarriageDetails: false,
  showPencilArt: true,
  guidedTour: true,
  showOriginalCard: false,
  heartRain: true,
  tapHeartRipples: true,
  bookMode: true,
  loveStartAt: '2026-12-29T21:07:00+05:30',
  loveApiUrl: '',
  loveSyncInterval: 8000,
};
```

- `hidePhotos: true` (default): no folder photographs, no hero photograph, no Memories chapter/navigation or original-card viewer inside the invitation. The cover illustration is a separate artwork, not a photo.
- `hidePhotos: false`: restores the hero and photo galleries. Marriage/post-marriage galleries and the original-card viewer also require `showMarriageDetails: true`; the viewer additionally requires `showOriginalCard: true`.
- `showMarriageDetails: false` (default): shows only the betrothal date, time and venues on the cover, first chapter and Our special days. Marriage information is available in Ask & Wish only. The countdown still advances to marriage at the betrothal start time, without displaying the exact marriage date outside the assistant. Set true to restore both date cards.
- `showPencilArt: true`: six chapter-specific pencil-art watermark illustrations independent of gallery visibility.
- `guidedTour: true`: a skippable first-opening tour through visible chapters, with next/back navigation. Session storage remembers completion; use Tour in the navigation to restart.
- `heartRain: true`: pink/white falling hearts over the animated cover art.
- `tapHeartRipples: true`: taps or mouse clicks on non-interactive areas of the cover and all invitation chapters create three expanding rose/gold waves with a beating heart in their center. Buttons/links retain their original particles, form fields are excluded, and background ripples do not increase the love counter. Set false to disable only the background effect. Reduced-motion preferences are respected.
- `bookMode: true`: a scrolling storybook with page-sized chapters, subtle perspective turns, gold progress at the top and right, next-page and back-to-top buttons. Scrolling remains natural; tall chapters can scroll on small screens.
- `loveStartAt`: fixed time used for the decorative one-heart-per-second counter. Keep it unchanged after public launch.
- `loveApiUrl`: leave empty for the static website, or configure the optional shared guest-reaction API described below.

Photo and marriage hiding are UI settings, not access restrictions. In a static site, configured dates, contact details and bundled files can be inspected in the source. Do not commit private images or the original card to a public repository unless you intend to publish them.

## Wedding details

Edit `src/wedding.config.js` to change event dates, contact details, venue names and music.

- Betrothal — Saturday, 9 January 2027, 11:00 AM IST, St. Antony's Forane Church.
- Betrothal reception — St. Joseph's Church Parish Hall, Avinissery.
- Marriage — Sunday, 17 January 2027, 12:05 PM IST, Holy Cross Shrine Church, Mapranam.
- Contacts: 9961927935, 9562301235 (the first phone number was provided twice, so it is displayed once).
- Email: aneenabibin2027@gmail.com.

The rose/ivory cinematic countdown with an original angular AB diamond monogram appears on the first chapter, then docks under the navigation for the rest of the book. It switches at the scheduled start time of each ceremony. After marriage its gold theme measures calendar years, months, days, hours, minutes and seconds indefinitely. Before marriage it displays months, days, hours, minutes and seconds. The .ics calendar files contain a 60-minute reminder; import/save into the guest's chosen calendar. As the card does not specify event end times, the default calendar duration is two hours, configurable by changing event `end`.

Google Maps buttons use venue-name searches by default. Before publishing, verify the three venue locations and set `mapUrl` / `receptionMapUrl` to the exact Google Maps share URLs, especially for St. Antony's Forane Church.

## Wedding-only chatbot and wishes

The floating **Ask & wish** button opens the wedding assistant.

- The FAQ uses a deterministic, invitation-only answer module (`src/assistant.js`). It answers supported questions from `wedding.config.js`, and declines unsupported requests. It is not a general-purpose LLM, so unusual or misspelled wording may need rephrasing.
- Visitors can select Send a wish, enter their name and a personal message, choose a template if desired, and preview the whole email.
- Open in Gmail builds a compose link with the recipient, subject and message filled in. The visitor signs in to their own Gmail if needed, checks the draft, and presses Send in Gmail. An ordinary email-app fallback is available.
- The site does not intercept passwords, store wishes on a server, or send email automatically. Gmail itself handles authentication and sending.

## Love counter

The displayed total is the number of seconds elapsed since the configured launch time plus guest tap counts. The automatic component is deliberately decorative, not verified human reactions. It stays consistent across reloads and keeps advancing even if the invitation is closed.

When `loveApiUrl` is empty, guest taps persist on that visitor's browser only via localStorage. Browsers on different devices do **not** share their tap counts. This is the default, immediately deployable GitHub Pages mode.

To aggregate taps from all guests, deploy the optional Cloudflare Worker + D1 service in `shared-reactions/` and set the returned Worker URL in the display config. It uses anonymous tap IDs, retries are idempotent, pending guest taps are queued locally while offline, and visitors poll the shared total. See **`shared-reactions/README.md`**. The backend is included in source but not deployed or connected to an account by default.

## Add real photographs later

When `hidePhotos` is false, these are independent auto-sliding galleries:

```
src/assets/photos/
├── save-the-date/
├── betrothal/
├── wedding/
└── post-wedding/
```

Copy your JPG, JPEG, PNG, WEBP, AVIF or GIF images into the appropriate folder, delete `sample-*.webp`, name files in desired order (01.jpg, 02.jpg, etc.), and rebuild. Vite automatically discovers them. The first non-sample save-the-date image becomes the hero automatically. Default placeholders are synthetic illustrative photographs rather than real photos of Aneena & Bibin.

The opening landscape illustration is separate: `src/assets/art/wedding-illustration.webp`. Its gentle pan/zoom and animated heart rain use CSS, not an animated video. It is always used on the opening screen.

## Music and style

The original 38-second instrumental is retained in `public/music/wedding-instrumental.mp3`. Adjust `audioVolume` or replace it with your own authorized recording. Guests can play/pause music at any time.

The V3 refinement is in `src/journey.css`. It adds the landscape cover, cinematic clock, pencil backgrounds, guided tour and enhanced betrothal layout. The original theme is in `src/styles.css`; storybook, progress and chatbot styling are in `src/storybook.css`. The romance refinement is in `src/romance.css`: the betrothal date uses a solitaire ring frame, the marriage date uses a chapel arch with a pair of wedding rings, and both preserve the same blush/ivory/gold palette. A shared animated icon system and delegated `RomanticFeedback.jsx` provide gentle motion plus heart/sparkle feedback for mouse, touch, and keyboard activation of buttons and links. The top gold progress bar has a traveling glimmer and a sparkle following the actual reading position. Reduced-motion preferences disable nonessential animations.

## Tests and deployment

```bash
npm test
npm run build
npm run preview
```

The tests cover event timing, calendar alarm timestamps, long-term anniversaries, default photo visibility, contact data, count calculations, FAQ scope, email compose links and the shared API's deduplication/CORS logic (using an in-memory database substitute), and server-rendered date themes & animated icon markup, marriage visibility defaults and the three cinematic clock phases.

For GitHub Pages, extract this project into your repository root, retain the hidden `.github/workflows/deploy.yml`, push to `main`, then open repository **Settings → Pages → Build and deployment → GitHub Actions**. Run the included workflow from the Actions tab, or push a commit. Vite's relative base supports repository URLs.

For an existing repository, copy the updated project files to its root (preserving .git), then:
```bash
npm ci
npm test
git add .
git commit -m "Refine cinematic invitation journey and betrothal"
git push
```

Review the personal phone numbers, email, addresses, photos and card before publishing. The project has not been publicly deployed.

## Source structure

```
src/
  App.jsx
  main.jsx
  wedding.config.js
  display.config.js
  assistant.js
  loveCount.js
  time.js
  photos.js
  styles.css
  storybook.css
  romance.css
  journey.css
  components/
    WeddingChat.jsx
    CountdownStrip.jsx
    GuidedTour.jsx
    Love.jsx
    Gallery.jsx
    Icon.jsx
    EventDate.jsx
    RomanticFeedback.jsx
  assets/
    art/wedding-illustration.webp
    art/pencil-*.webp
    photos/
public/
  original-invitation.webp
  music/wedding-instrumental.mp3
shared-reactions/
  worker.js
  schema.sql
  wrangler.toml.example
  README.md
tests/
.github/workflows/deploy.yml
```

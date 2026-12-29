# Aneena & Bibin — Wedding Invitation

A complete static React 19 + Vite wedding invitation in blush pink and creamy ivory. It works without a backend, external font CDN, paid APIs, or API keys. The entire project is ready to commit to GitHub.

## Run locally

Use Node.js 22 LTS or newer.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. Open the invitation to start the background music. Most browsers require an initial tap or click before allowing audio; this is intentional.

## Edit wedding details

All main event details are in `src/wedding.config.js`. The actual invitation card is stored in `public/original-invitation.webp`.

- Betrothal: Saturday, 9 January 2027, 11:00 AM IST, St. Antony's Forane Church.
- Betrothal reception: St. Joseph's Church Parish Hall, Avinissery.
- Marriage: Sunday, 17 January 2027, 12:05 PM IST, Holy Cross Shrine Church, Mapranam.
- Countdown automatically switches at each ceremony's scheduled **start time**. After marriage, the counter counts calendar years, months, days, hours, minutes and seconds indefinitely.
- Google Maps buttons currently use venue-name searches; replace `mapUrl` and `receptionMapUrl` with the exact verified venue share links when you have them. Confirm all three locations before publishing, especially St. Antony's Forane Church.
- Calendar reminders export an .ics file with a 60-minute reminder. Import/save that event into your preferred calendar and allow its notifications. The card did not specify end times; the calendar files use a configurable two-hour duration by default.

## Add real photographs

Each folder is an independent photo carousel:

```
src/assets/photos/
├── save-the-date/
├── betrothal/
├── wedding/
└── post-wedding/
```

1. Copy JPG, JPEG, PNG, WEBP, AVIF or GIF images into the relevant folder.
2. Delete the `sample-*.webp` files when replacing demo photos. They are synthetic illustrative photos, not photographs of Aneena and Bibin. The post-wedding demo reuses some sample images.
3. Name your photos in order (e.g. `01.jpg`, `02.jpg`, `03.jpg`).
4. Run the build or push to GitHub again. Vite automatically discovers images from the folders. No gallery code or list needs editing. The first non-sample save-the-date image becomes the cover/hero photo automatically.

Galleries support auto-scroll, swipe, individual photo navigation, pause/resume and fullscreen viewing. If you leave a folder empty, it shows a "Memories coming soon" placeholder.

## Customize music

The included MP3 in `public/music/wedding-instrumental.mp3` is an original generated 38-second romantic instrumental, lightly faded for repeat playback. Replace it with your own authorized audio and edit the `music` property of `src/wedding.config.js` if the filename changes. Adjust `audioVolume` between 0 and 1. The floating music control allows guests to mute or play.

The Instagram-inspired love effect is a decorative simulation. It auto-increases while the page is visible and stores the visitor's own taps locally; it is not a real global count. No analytics or visitor tracking are present.

## Test and build

```bash
npm test
npm run build
npm run preview
```

The tests cover IST event timing, three countdown phases, calendar-correct duration counting, long-term anniversaries, Google Maps URLs and .ics alarm timestamps.

## Deploy with GitHub Pages

1. Create your own repository and extract this project's contents into its root.
2. Commit and push to the main branch. Include the hidden `.github/workflows/deploy.yml` file.
3. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as its source.
4. Run the "Deploy wedding invitation to GitHub Pages" workflow from the Actions tab, or push another commit to main.
5. GitHub Pages displays the published website URL after a successful deployment. The relative Vite base works at a repository path such as `https://USERNAME.github.io/REPOSITORY/`.

Example Git commands after creating your repository:
```bash
git init
git add .
git commit -m "Create wedding invitation website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

**Privacy:** GitHub Pages can make the invitation, including the family addresses, phone number, photographs and original card, publicly accessible. Review these details and remove anything that should remain private before publishing. No website has been published automatically.

## Project structure

```
src/
├── App.jsx
├── main.jsx
├── styles.css
├── wedding.config.js
├── time.js
├── photos.js
├── assets/photos/
└── components/
    ├── Gallery.jsx
    └── Icon.jsx
public/
├── original-invitation.webp
├── favicon.svg
└── music/
tests/time.test.js
.github/workflows/deploy.yml
vite.config.js
package.json
package-lock.json
```

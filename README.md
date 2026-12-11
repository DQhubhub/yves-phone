# Yves’s Phone · CC Lab portfolio

Open `index.html` to start. Tap to wake the phone. The birthday reminder provides the four-digit code **0509**. Swipe up, select the unlock button, or press Up Arrow. Enter the digits with the on-screen keypad or your keyboard.

The phone uses a 393 × 852 CSS-pixel screen at its full desktop size, with uniform scaling in smaller windows so the width-to-height ratio stays fixed. Its original wallpaper, glyphs and interface use a single iOS 17-era design reference. The clock and calendar use a fixed demo snapshot.

## Edit the content

- **Projects** — seven completed assignment pages, each with a local sketch and its original OpenProcessing link. Edit the projects list in phone.js.
- **Notes and About** — edit the individual entries in `noteEntries` in `phone.js`. The entries are English translations and fictional portfolio notes.
- **Photos** — edit albumPhotos in phone.js. Four albums contain 42 supplied photos.
- **Messages, Weather and Calendar** — edit `conversations`, the Weather cards and `events` in `phone.js`. December 2026 is illustrative. When changing the demo month, update the weekday offset, number of days and date labels together.
- **Passcode and Easter egg** — edit `settings` in `phone.js`. Keep the passcode to four digits. It is a puzzle visible in the public source. The pinned note reads the same question as the demo ChatGPT app. Matching ignores case, repeated whitespace and trailing punctuation. Edit the scripted paragraphs in assistantStory in phone.js.
- **Session behavior** — visit Files, Notes, Photos, Messages, Weather and Calendar through their app views to unlock ChatGPT. Direct project links do not count as an app visit. The demo inbox and unlock progress use `sessionStorage` in the current tab. The inbox sends nothing and the demo chat uses a predefined staged conversation and waits for Yes before revealing the final message. Serve the site over HTTP for reliable session behavior across pages. Clear session storage or start a fresh tab session to reset.

## Assignment guidance

1. **Part 1 — HTML and content.** Home, seven project pages, About note and Photos provide the portfolio structure. Each project has a description and sketch.
2. **Part 2 — CSS.** `style.css` contains the responsive phone frame, lock screen, home grid and app layouts. Verify desktop and phone sizes after adding final images and text.
3. **Part 3 — JavaScript and p5.js.** The phone uses JavaScript and the embedded sketches use Canvas and local adapters. If the rubric specifically requires the actual p5.js library or original OpenProcessing iframe embeds, confirm that requirement before submission.

## Preview and deploy

The site has no build step. For an HTTP preview, use any local static server with this folder as its root. For example, if Python is installed, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

To publish with GitHub Pages, commit all files in this folder to the root of your portfolio repository. In the repository’s Pages settings, select deployment from the branch and folder containing `index.html`. Open the published URL and test direct project page URLs and their return links. The relative paths also support hosting beneath a repository subdirectory.

Before submitting, verify the unlock sequence, each app and live sketch. Review personal photos and diary entries before making the site public.




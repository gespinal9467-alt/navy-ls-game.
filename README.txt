U.S. NAVY LS CHALLENGE — iPHONE HOME SCREEN WEB APP

CONTENTS
- index.html: the game
- manifest.webmanifest: install metadata
- sw.js: offline service worker
- icons/: Home Screen icons

IMPORTANT
A Progressive Web App must be served from HTTPS (or localhost). Opening index.html directly from Files will let you preview the game, but will NOT enable Add to Home Screen or offline caching.

EASIEST DEPLOYMENT
1. Upload the contents of this folder (keep the folder structure) to an HTTPS static host, such as GitHub Pages, Netlify, or another web host.
2. Open the resulting HTTPS URL in Safari on your iPhone.
3. Let the page finish loading once while online.
4. Tap Safari's Share button.
5. Choose “Add to Home Screen”. If needed, scroll the Share sheet to find it.
6. Keep “Open as Web App” enabled if shown, then tap Add.
7. Launch “Navy LS” from the Home Screen. The game shell and all eight missions are cached for offline use after the first successful online load.

PROGRESS
Game progress is saved locally in the browser/Home Screen web app using local storage. Clearing website data may erase progress.

This is an independent fictional training game, not an official U.S. Navy product. It is not a substitute for current Navy instructions, command guidance, or formal training.

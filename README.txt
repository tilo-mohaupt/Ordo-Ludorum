ORDO LUDORUM – Ordo Mundi, Ordo Temporum, Ordo Locorum and Ordo Fugae
=====================================================================

The start screen (index.html) lets you pick a game. Each game lives in its own folder:
  ordo-mundi/       Ordo Mundi, the geography ranking game
  ordo-temporum/    Ordo Temporum, the history timeline game
  ordo-locorum/     Ordo Locorum, where and when: pin history on the world map
  ordo-fugae/       Ordo Fugae, catch the fugitive across the world (and the route race)

Everything each game needs is inside its index.html. Once the site has been opened,
all four games also work offline.

ON AN IPAD – install it as a home-screen app
  1. Open https://tilo-mohaupt.github.io/ordo-ludorum/ in Safari.
  2. Tap Share → "Add to Home Screen" → Add.
  3. Open Ordo Ludorum from the home screen once while online.
  From then on all four games start without internet.

Shared between the games on one device: the chosen style, the language and pasted Firebase settings.

ONLINE PLAY AND THE SHARED HISTORY (Firebase)
  firebase-config.json   the settings copied from the Firebase console (all games read it from here)
  firebase-rules.json    paste into Realtime Database → Rules → Publish
  Database paths: rooms/ and history/ (Ordo Mundi), temporum/rooms/ and temporum/history/ (Ordo Temporum),
  locorum/rooms/ and locorum/history/ (Ordo Locorum), fugae/rooms/ and fugae/history/ (Ordo Fugae).

Files
  index.html, manifest.webmanifest, icon-*.png   the start screen and home-screen app
  sw.js                                          keeps the offline copy of the whole site

For private use.

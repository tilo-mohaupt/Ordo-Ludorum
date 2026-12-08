ORDO LUDORUM – Ordo Mundi and Ordo Temporum
===========================================

The start screen (index.html) lets you pick a game. Each game lives in its own folder:
  ordo-mundi/       Ordo Mundi, the geography ranking game
  ordo-temporum/    Ordo Temporum, the history timeline game

Everything each game needs is inside its index.html. Once the site has been opened,
both games also work offline.

ON AN IPAD – install it as a home-screen app
  1. Open https://tilo-mohaupt.github.io/ordo-ludorum/ in Safari.
  2. Tap Share → "Add to Home Screen" → Add.
  3. Open Ordo Ludorum from the home screen once while online.
  From then on both games start without internet.

Shared between both games on one device: the chosen style, saved games and pasted Firebase settings.

ONLINE PLAY AND THE SHARED HISTORY (Firebase)
  firebase-config.json   the settings copied from the Firebase console (both games read it from here)
  firebase-rules.json    paste into Realtime Database → Rules → Publish
  Database paths: rooms/ and history/ (Ordo Mundi), temporum/rooms/ and temporum/history/ (Ordo Temporum).

Files
  index.html, manifest.webmanifest, icon-*.png   the start screen and home-screen app
  sw.js                                          keeps the offline copy of the whole site

For private use.

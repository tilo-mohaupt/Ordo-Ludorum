ORDO LUDORUM – Ordo Mundi, Ordo Temporum, Ordo Locorum, Ordo Fugae, Quis Sum?, Ubi Est? and Ordo Finium
======================================================================================================

The start screen (index.html) lets you pick a game. Each game lives in its own folder:
  ordo-mundi/       Ordo Mundi, the geography ranking game
  ordo-temporum/    Ordo Temporum, the history timeline game
  ordo-locorum/     Ordo Locorum, where and when: pin history on the world map
  ordo-fugae/       Ordo Fugae, catch the fugitive across the world (and the route race)
  quis-sum/         Quis Sum?, who am I? Name famous people and lost empires in as few clues as you can
  ubi-est/          Ubi Est?, where is it? Pin famous places; the kilometres off add up until you're out
  ordo-finium/      Ordo Finium, which year is this map? Read it from the borders

Everything each game needs is inside its index.html. Once the site has been opened,
all seven games also work offline. Ubi Est? loads its photos from Wikimedia Commons;
they stay on the device once shown, or all at once from its setup page.

ON AN IPAD – install it as a home-screen app
  1. Open https://tilo-mohaupt.github.io/Ordo-Ludorum/ in Safari.
  2. Tap Share → "Add to Home Screen" → Add.
  3. Open Ordo Ludorum from the home screen once while online.
  From then on all seven games start without internet.

Shared between the games on one device: the chosen style, the language and pasted Firebase settings.

ONLINE PLAY AND THE SHARED HISTORY (Firebase)
  firebase-config.json   the settings copied from the Firebase console (all games read it from here)
  firebase-rules.json    paste into Realtime Database → Rules → Publish
  Database paths: rooms/ and history/ (Ordo Mundi), temporum/rooms/ and temporum/history/ (Ordo Temporum),
  locorum/rooms/ and locorum/history/ (Ordo Locorum), fugae/rooms/ and fugae/history/ (Ordo Fugae),
  quis/rooms/ and quis/history/ (Quis Sum?), ubi/rooms/ and ubi/history/ (Ubi Est?),
  finium/rooms/ and finium/history/ (Ordo Finium),
  holmstead/ (Holmstead, which has its own site but shares this Firebase project).

Files
  index.html, manifest.webmanifest, icon-*.png   the start screen and home-screen app
  sw.js                                          keeps the offline copy of the whole site

THANKS
  Ubi Est? is based on "Wo ist …?" by Johannes Zahner, who let us use his places and riddles.
  Its photos come from Wikimedia Commons (author and licence on every card), its longer texts from Wikipedia (CC BY-SA 4.0).
  The historical borders in Ordo Finium, Ordo Locorum and Quis Sum? come from Cliopatria, Seshat Global History Databank
  (github.com/Seshat-Global-History-Databank/cliopatria, CC BY 4.0), simplified and corrected in places.

For private use.

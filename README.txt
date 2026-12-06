ORDO MUNDI – offline edition
============================

This folder is a complete copy of the game. Everything it needs – game, data,
map, flags and fonts – is inside index.html. No internet connection and no
Claude account are needed to play.

ON A COMPUTER (Mac, Windows, Linux) or an Android tablet
  Open index.html in any modern browser (Safari, Chrome, Edge, Firefox).
  That's it – it works with Wi-Fi switched off.

ON AN IPAD – install it as a home-screen app
  The Files app only shows a preview of the game file and won't run it, so the folder has
  to be put online once. After that the iPad keeps its own copy and plays offline.

  1. Put this folder on a free web host that uses https, for example:
     - GitHub Pages: create a free account, make a new public repository,
       upload all files of this folder (index.html must be at the top level),
       then Settings → Pages → Deploy from branch "main", folder "/ (root)".
       After a minute your game is at https://YOUR-NAME.github.io/REPOSITORY/
     - Netlify or Cloudflare Pages: both let you drag and drop this folder.
  2. On the iPad, open that address in Safari (not inside another app).
  3. Tap the Share button → "Add to Home Screen" → Add.
  4. Open Ordo Mundi from the home screen once while online.
     From now on it starts without internet, full screen, like an app.

  Good to know
  - Saved games and player names live on that iPad only.
  - If you delete the home-screen icon, the offline copy goes with it –
    just add it again from the web address.
  - The web host is only needed for installing. You can delete the site
    afterwards, but then you can't reinstall without putting it up again.
  - Use iPadOS 15 or newer. Turn Auto-Lock up (Settings → Display &
    Brightness) so the screen stays on during a game.

Files
  index.html             the whole game
  manifest.webmanifest   app name and icon for the home screen
  sw.js                  keeps the offline copy on the iPad
  icon-*.png             home-screen icons

Data compiled December 2026 – see the print-and-play PDF for sources.
For private use.

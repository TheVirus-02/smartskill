# CineHub — Movie Streaming & Discovery Starter (HTML / CSS / JS)

A ready-to-edit Visual Studio Code project combining three movie platform layouts:
- **Featured** (full-bleed hero showcase with interactive bottom poster switcher)
- **Discover** (live search, genre filter pills, Popular Now & Now Playing poster grids)
- **Movie Hub** (cinematic detail page with IMDb badge, top cast, synopsis, Play Now modal, and More Scenes carousel + lightbox)
- **Watchlist** (saved titles persisted in `localStorage`)

## How to Run in Visual Studio Code
1. Unzip this folder and open `cinehub/` in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if you don't already have it.
3. Right-click `index.html` and choose **Open with Live Server** (or simply double-click `index.html` in your file explorer).

## How to Customize
- **Add or edit movies:** Open `script.js` and edit the `MOVIES` array at the top of the file.
- **Swap images:** Replace or add your own `.jpg` / `.png` files inside the `images/` folder and update the `poster`, `backdrop`, and `scenes` paths in `script.js`.
- **Change theme colors:** Edit the CSS variables inside `:root` at the top of `style.css`.
- **Connect real trailers:** Inside `index.html` / `script.js`, replace the `.player-viewport` preview image with an HTML5 `<video controls>` element or a YouTube `<iframe>` embed URL.

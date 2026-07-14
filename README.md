# TubeClone — a YouTube-style video browsing UI

A front-end clone of a YouTube-like video browsing experience: home grid, category filters, search, and a watch page with related videos and comments. Built with plain HTML/CSS/JS and a hash-based router — no framework, no build step.

Videos are mock data (`data.js`); thumbnails and avatars are generated on the fly from `picsum.photos` and `dicebear.com`, so an internet connection is needed to see images (the UI itself works offline).

## Run it
Just open `index.html` in a browser.

## Pages
- **Home** (`#/`) — video grid with category chips
- **Category** (`#/category/<name>`) — filtered grid
- **Search** (`#/search/<query>`) — filtered by title/channel
- **Trending** (`#/trending`) — sorted by view count
- **Watch** (`#/watch/<id>`) — player mock, description, comments, related videos

## Files
- `index.html` — layout shell (header, sidebar, content mount)
- `style.css` — dark YouTube-inspired theme
- `data.js` — mock video/channel data generator
- `script.js` — router + rendering

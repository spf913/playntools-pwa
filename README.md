# Play n Tools launcher

An installable web app (PWA) for [playntools.com](https://playntools.com): search hundreds of free browser games, calculators and learning tools, keep favourites, and open any of them with one tap.

**Open it:** https://spf913.github.io/playntools-pwa/  (then choose "Install app" or "Add to Home screen")

- Works offline: the launcher and the full list are stored on your device. The games and tools themselves open on playntools.com and need the internet.
- No tracking, no cookies, no outside requests. Favourites stay in your browser.
- Plain HTML, CSS and JavaScript; hosted free on GitHub Pages.

## Updating the list

`python make_pwa.py path/to/website/database/seed/catalog.json` rewrites `data.js` and gives the service worker a new cache name, so installed copies update on their next visit.

## License

MIT. Play n Tools is an independent site.

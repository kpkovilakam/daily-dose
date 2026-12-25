# Daily Dose

A daily dashboard with the time, a greeting, a wallpaper of a place in India and a quote. The wallpaper and the quote change at midnight.

It is plain HTML, CSS and JavaScript. There is nothing to install or build: open `index.html` in a browser to run it.

## Where to change things

| To change | Edit |
| --- | --- |
| Name, 12 or 24 hour clock, greetings | `js/config.js` |
| Wallpapers and place names | `js/wallpapers.js`, with the photos in `wallpapers/` |
| Quotes | `js/quotes.js` |
| Fonts, sizes, colours and layout | `css/style.css` |
| How the page works | `js/app.js` |

### Add a wallpaper

1. Put a landscape photo, about 2560 pixels wide, in `wallpapers/`.
2. Copy an entry in `js/wallpapers.js` and change its details.

## Hosting

The site runs on GitHub Pages from the `main` branch. Every push to `main` updates the live page within a few minutes.

## Credits

- Photos are from [Unsplash](https://unsplash.com/license). Each photographer is named on the page and in `js/wallpapers.js`.
- The logo (`favicon.svg` and `apple-touch-icon.png`) is a D in the colours of a rising sun, drawn for this project. The browser tab version has a transparent background. The phone home screen version keeps a cream one, because iPhones fill transparent icons with black.
- Typeface: the system typeface of the device, which is San Francisco on Apple devices. There are no font files in this repository.

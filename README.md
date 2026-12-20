# Portfolio

A retro desktop-style personal portfolio page. It runs as a static site.

## Preview

![Portfolio screenshot](assets/screenshot.png)

## Credits

- Developer: shinoholic
- Original website and its credits: https://xp.mescomputer.com.tr/

## Files

- `index.html` - page shell and script/style links.
- `css/style.css` - all styles and theme colours.
- `js/profile.js` - all site content. Edit this file to change the site.
- `js/main.js` - builds the page from `js/profile.js` and adds the "Read more" toggle.
- `js/theme.js` - picks a random theme colour on each visit.
- `assets/icons.svg` - icon set used by the page.
- `assets/screenshot.png` - preview image for this README.

## Edit the content

Open `js/profile.js` and change the values.

- Text values are plain strings.
- `external: true` opens a link in a new tab.
- Lists can be longer, shorter, or empty.
- Extra icons can be added to `assets/icons.svg` as `<symbol id="i-name">`.
  Tool tile colours are set by `.k-name` in `css/style.css`.

## Run locally

The page needs a local web server so the icons load.

```sh
python3 -m http.server 3000
```

Then open http://localhost:3000/.

The page needs JavaScript to show its content.

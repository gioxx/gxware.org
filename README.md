# gxware.org

The home page of [gxware.org](https://gxware.org): every project with its own `*.gxware.org` site, as a deck of cards the visitor deals.

The site is static, in English (`/`) and Italian (`/it/`), and is served by GitHub Pages from `docs/`. It has no dependencies: the build needs only Node.js.

## Change something

| What | Where |
| --- | --- |
| Projects, card text, footer, translations | `src/content.mjs` |
| Card illustrations | `src/scenes.mjs` |
| Page, artwork, styles, script | `src/template.html` |
| Screenshots on the back of the cards | `docs/img/cards/<id>.jpg`, 640 px wide |

Then rebuild:

```bash
node build.mjs     # writes docs/index.html and docs/it/index.html
node images.mjs    # social images and icons, only if the artwork or headline changed (needs Chrome)
```

Do not edit the two `index.html` files by hand: the build overwrites them.

## Preview

```bash
python3 -m http.server 8000 --directory docs
```

Open <http://localhost:8000>.

## Add a project

1. Add an entry to `projects` in `src/content.mjs`, with both languages.
2. Draw its 320×200 scene in `src/scenes.mjs`, under the same `id`.
3. Save a screenshot as `docs/img/cards/<id>.jpg`.
4. Update the number of projects in the `og` headline points, then run both commands above.

## License

Released under the [MIT License](LICENSE).

The license does not cover what belongs to others: product names, logos, trademarks and the characters drawn on the shelf remain with their owners, and the fonts keep their own licenses, listed in `docs/third-party-notices.txt`.

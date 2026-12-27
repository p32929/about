# About

One About page for all my apps: https://p32929.github.io/about/

| Address | What it shows |
|---|---|
| `?app=mega-llm` | the page of one app |
| no app, or an unknown one | the list of apps |
| `?app=mega-llm&v=1.0.10` | that version (digits and dots only) |
| `?app=mega-llm&theme=dark` | always dark, or `light`. Without it, the page follows the phone |
| `?app=mega-llm&store=1` | the same page with nothing about donating, for the App Store and Google Play versions |

## Add an app

1. Put its icon in `img/`: a square picture, about 256 px, like `img/my-app.webp`.
2. In `data.js`, copy the `"mega-llm"` entry inside `APPS`, call it `"my-app"`, and change the words, the icon and the colours.
3. If the app is also in `OTHER_APPS`, remove it there, or it shows twice.
4. Push to `main`. After a minute or two it is live at `https://p32929.github.io/about/?app=my-app`

Write nothing about donating in the app's words: the store version shows them too.

The font is Courier Prime (license in `fonts/OFL.txt`).

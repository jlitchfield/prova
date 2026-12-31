# prova

Prova: a test, or a try. Experiments with the [Campo](https://github.com/jlitchfield/campo)
design system as it's published on npm, to find out whether its components hold
up in real screens.

A change to Campo that isn't released yet is tried in Campo's own playground,
not here.

## Run it

You need Node 22.12 or later.

```sh
npm install
npm run dev     # a local site that reloads as you edit
npm run check   # types, lint, and Campo's setup and page checks
npm run build   # the finished site, in dist/
```

## Add an experiment

1. Make a folder in `src/experiments/`. Its name becomes its address:
   `notification-settings` is at `#/notification-settings`.
2. Add an `index.tsx` with two exports. `about` holds the title and the
   question the experiment answers about Campo. The default export is the page.
3. That's all. The home page finds it and lists it.

Every page uses at least one Campo component. That's how adoption is measured
here, and it's stricter than for a product.

When Campo can't do something, leave the gap visible and open an issue in Campo.
Styling around it would hide what the experiment was meant to find.

## How it fits together

[React](https://react.dev) draws the pages, and [Vite](https://vite.dev) runs
the local site and builds the finished one. [TypeScript](https://www.typescriptlang.org)
checks the code as you write it: Campo's React components only accept the
combinations Campo supports, so a mistake shows up as an error in your editor.

| File | Job |
| --- | --- |
| `index.html` | The one HTML page everything is drawn into |
| `src/main.tsx` | Starts Campo, then React |
| `src/App.tsx` | The frame around every experiment: the link home, the theme picker and the list |
| `src/experiments.ts` | Finds the experiments |
| `src/styles.css` | Loads the fonts and Campo, then the frame's layout |

Icons load from a public CDN (jsDelivr), Campo's default, so they need a
network connection.

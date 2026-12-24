# Pipeline showcase

A small website built through an AI development pipeline: agents do the work, automatic checks test it, and a person decides what ships.

## Run it

You need Node 22 or later and Python 3.

```sh
npm ci
npx playwright install chromium
npm run dev     # http://localhost:4173
npm run check   # every check except the secret and code scans
```

The site is plain files in `public/`, with no build step.

## The design configurator

The home page shows design styles, options and principles as working elements, to try, choose and tune. Choices are kept in the visitor's browser and never sent anywhere.

| File in `public/configurator/` | What it holds |
|---|---|
| `options.js` | Every question, option, principle and word on the page. Start here to add one |
| `samples.js`, `samples.css` | The working elements |
| `behaviour.js` | What they do when used, and the motion techniques |
| `principles.js` | The pictures of the laws |
| `app.js`, `page.css` | The page around them |

The fonts are under the SIL Open Font License, in `public/fonts/LICENSE.txt`.

## What every change must pass

| Check | What it blocks |
|---|---|
| Page | Invalid HTML, accessibility faults, sideways scrolling, browser errors |
| Dependencies | Packages with known high-severity faults |
| Secrets | Passwords and keys, anywhere in the history |
| Code scan | Security faults in the code and the workflows |

A person reviews and merges each change once its checks pass.

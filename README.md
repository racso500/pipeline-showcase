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

## What every change must pass

| Check | What it blocks |
|---|---|
| Page | Invalid HTML, accessibility faults, sideways scrolling, browser errors |
| Dependencies | Packages with known high-severity faults |
| Secrets | Passwords and keys, anywhere in the history |
| Code scan | Security faults in the code and the workflows |

A person reviews and merges each change once its checks pass.

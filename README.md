# Rishi Gowda — Portfolio (React + Tailwind + shadcn/ui)

This is the "avionics HUD" version of your portfolio — the one with the interactive
artificial horizon and tabbed experience log. It's a real Vite + React project, not
a single artifact file, so it runs the same locally as it does in the Claude preview.

```
rishi-portfolio/
├── index.html
├── package.json
├── src/
│   ├── App.jsx              ← the whole site (same code you saw in the artifact)
│   ├── main.jsx
│   ├── index.css
│   ├── components/ui/       ← shadcn/ui components (tabs, separator)
│   └── lib/utils.ts
└── ...config files
```

## Running it in VS Code

1. Open the `rishi-portfolio` folder in VS Code.
2. Open a terminal (`` Ctrl+` ``) and install dependencies — this needs internet access on
   your machine, which is why I couldn't do this step for you:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the URL it prints (usually `http://localhost:5173`) in your browser.

Edit `src/App.jsx` and the page hot-reloads instantly.

## Building for hosting

```bash
npm run build
```

This produces a `dist/` folder — a set of plain HTML/CSS/JS files, no different from
any other static site. Host `dist/` exactly like the vanilla version:

- **GitHub Pages**: push the repo, then in `Settings → Pages` set the build to
  deploy from GitHub Actions using the standard "Static site" / Vite workflow
  (or push the contents of `dist/` to a `gh-pages` branch).
- **Netlify**: drag the `dist/` folder onto app.netlify.com — or better, connect
  the repo and set Build command `npm run build`, Publish directory `dist`.
- **Vercel**: import the repo — it auto-detects Vite and configures itself.

## Before you publish

Same two flags as before, still unresolved:
- The résumé download link in the hero isn't wired to a file yet.
- The DRDO internship bullet omits a disputed "7% fuel efficiency" figure —
  confirm it against your actual results before adding it back to `EXPERIENCE`
  in `src/App.jsx`.

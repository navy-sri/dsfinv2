# Dhanasri Finvisory website

React + Vite website prepared for GitHub Pages.

## Publish on GitHub Pages

1. Create a **public** GitHub repository named `dhanasri-website`.
2. Upload the contents of this folder to the repository root (including the hidden `.github` folder).
3. Open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Open the **Actions** tab. The workflow builds and publishes the site after each push to `main`.
5. The public URL will be `https://YOUR-GITHUB-USERNAME.github.io/dhanasri-website/`.

The Vite base path in `vite.config.js` is set for the repository name `dhanasri-website`. If you choose a different repository name, update that base path to `/<repository-name>/` before publishing.

## Local development

```bash
npm install
npm run dev
```

## Add events

Edit the `events` array near the top of `src/App.jsx`. The homepage shows the first two entries; the Events archive shows all entries.

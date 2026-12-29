# CMD app pages

One static site with a landing page and a privacy page for each CMD app.
Built with Astro, made to be published on GitHub Pages.

## Change an app

Everything about an app is in its own folder, `src/content/apps/<app>/`:

- `app.yaml`: text, colours, store links and page sections
- `privacy.th.md`, `privacy.en.md`: the privacy policy, one per language
- the images and sounds the page uses

**When an app launches,** put its store address in `app.yaml`. The button replaces "Coming soon" by itself:

```yaml
store: { googlePlay: "https://play.google.com/store/apps/details?id=..." }
```

Also check `note`, which may still say the app isn't out.

**To add an app,** copy a folder, rename it and edit the files. The folder name becomes the address.
The first entry in `languages` is served at `/<app>/`, others at `/<app>/<lang>/`.
Section types are listed in `src/content.config.ts`. In YAML, put quotes around text that contains a comma or colon.

Don't rename a folder once an app is in a store: its privacy link would break.

## Commands

- `npm install`, then `npm run dev`: preview at http://localhost:4321
- `npm run build`: build to `dist/`. Fails on missing text, images or privacy pages, and on broken links

## Publishing

`.github/workflows/deploy.yml` publishes every push to `main`.
Set repository Settings → Pages → Source to "GitHub Actions" once.
The workflow works out the address itself, for github.io and for a custom domain.

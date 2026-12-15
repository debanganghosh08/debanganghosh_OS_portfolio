# Debangan Ghosh: Open-Source Contributions Portfolio

Personal portfolio for [@debanganghosh08](https://github.com/debanganghosh08) showing my open-source
contribution history (pull requests and in-progress CNCF fixes) and my current goal:
GSoC 2027 / LFX Mentorship / Outreachy via CNCF.

Built with Next.js, React and Tailwind CSS as a static export.

## Run locally

```bash
npm install && npm run dev
```

Then open http://localhost:3000.

To produce the static site in `out/`:

```bash
npm run build
```

When hosting under a sub-path (for example a GitHub Pages project site), set the base path at build time:

```bash
# bash / zsh
NEXT_PUBLIC_BASE_PATH=/debanganghosh_OS_portfolio npm run build
```

```powershell
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/debanganghosh_OS_portfolio"; npm run build
```

## Editing content

- Contribution timeline and CNCF fix list: `app/components/Timeline.tsx`
- Page sections (hero, fix queue, about, contact): `app/page.tsx`
- Theme and animations: `app/globals.css`

## Avatar placeholder

`public/me.png` is a placeholder image carried over from the template. Replace it with your own photo
(keep the filename `me.png`, or update the `src` in `app/page.tsx`).

## Credits

Based on the GitFolio template ([github-samples/gitfolio](https://github.com/github-samples/gitfolio)),
MIT License, Copyright GitHub, Inc. See `LICENSE`.

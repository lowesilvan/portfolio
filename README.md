# lowesilvan.github.io

Personal site of Lowe Mbonda, live at https://lowesilvan.github.io/.

Static [Astro](https://astro.build) site. Pushes to `master` build and deploy to GitHub Pages through `.github/workflows/deploy.yml`; pull requests only build.

```sh
npm ci
npm run dev      # http://localhost:4321/
npm run build    # output in dist/
```

The CV PDF in `public/` is printed from the resume page, so update `src/data/resume.ts` first, then with `npm run preview` running:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer \
  --print-to-pdf=public/lowe-mbonda-cv.pdf http://localhost:4321/resume/
cp public/lowe-mbonda-cv.pdf public/portfolio/  # old URL from before the site moved to the root
```

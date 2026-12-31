# portfolio

Personal site of Lowe Mbonda, live at https://lowesilvan.github.io/portfolio/.

Static [Astro](https://astro.build) site. Pushes to `master` build and deploy to GitHub Pages through `.github/workflows/deploy.yml`; pull requests only build.

```sh
npm ci
npm run dev      # http://localhost:4321/portfolio/
npm run build    # output in dist/
```

The CV PDF in `public/` is printed from the resume page, so update `src/data/resume.ts` first, then with `npm run preview` running:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer \
  --print-to-pdf=public/lowe-mbonda-cv.pdf http://localhost:4321/portfolio/resume/
```

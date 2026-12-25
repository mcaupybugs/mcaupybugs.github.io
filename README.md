# mcaupybugs.github.io

Personal site of Vishal Yadav: about, experience, projects and blog.

- Edit experience, projects, videos and links in `lib/data.ts`.
- Add a project: one entry in `projects`. `world` is its background and text colour, which the page wears. That is enough for a tile.
- To make a project playable, add a component to `components/toys/`, list it in `components/toys/index.tsx` and set `toy` and `hint`.
  Animate with `useLoop`, which stops off screen and respects reduced motion. `featured: true` puts it on the first screen (eight fit).
- Add a video: put its id and title first in `videos`, and save its thumbnail as `public/videos/<id>.jpg`. Keep eight so the wall stays full.
- Add a blog post as a Markdown file in `content/posts/`.
- `npm run dev` to preview, `npm run build` to export static HTML to `out/`.
- Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

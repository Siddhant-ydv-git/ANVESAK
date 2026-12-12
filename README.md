# ANVESAK website
Multipage Next.js 14 + TypeScript + Tailwind. No backend. Content lives in `data/site.ts`.
Pages: Home (welcome, story, mission, supporters) · Journey (river) · Engineering · Field tests (map, expedition, results) · Gallery · Team · Coverage · What's next.
Videos: add links in `videos` in data/site.ts. Team avatars/logos: public/assets/people and /logos (replace with higher-res originals).

    npm install
    npm run dev:full     # everything visible, for you (embargoed images + numbers shown)
    npm run dev          # the PUBLIC view (embargoed content locked)
    npm run build        # public build, this is what Vercel runs

## The embargo system (manuscripts in preparation)
Embargoed material is kept OUT of the public bundle, not just hidden:
- `private-assets/`  embargoed images (bathymetry maps, 3D models, pool/LiDAR plots). Gitignored. Copied to `public/` only by `dev:full` / `build:full`.
- `data/embargoed.ts`  embargoed numbers (depths, areas, point counts, calibration accuracy). Gitignored. Not bundled in public builds.
- Public builds show "Embargoed until publication" locks on /data and masked numbers on /field-tests.

**To publish safely:** push to GitHub (the two paths above are in .gitignore, so they stay on your computer), import the repo on Vercel with default settings. Do not set NEXT_PUBLIC_EMBARGO on Vercel.
**When your papers are out:** put the images in `public/assets/photos/`, move the values from `data/embargoed.ts` into the arrays in `data/site.ts`, and remove the `Gate`/`Stat` wrappers (or just deploy with `NEXT_PUBLIC_EMBARGO=off` and commit those two files).
Photos of the vehicle and field work are public by default, and so are the design parameters (hull size, thrusters, sensors) listed in `data/site.ts`. Remove any you want held back.

Palette: tailwind.config.ts. Fonts: Space Grotesk + Inter via Google Fonts.

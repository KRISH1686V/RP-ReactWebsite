
# RoboParadigm — Project Notes & Edit Guide

This repository is a small React (Vite) site for the RoboParadigm project. The site is intentionally minimal and uses a dark, futuristic theme. This README explains where to change text, styles, and where to add images and 3D/models.

Quick start

```bash
npm install
npm run dev
```

Where to put images and models

- Add images to: `public/images/` (create this folder if missing).
- Use them in React as: `/images/your-file.jpg` or `/images/hero-01.png`.
- Add 3D assets (STL/URDF) to: `public/models/` and reference or upload at runtime via the ArmViewer file input.

Files you will edit (short checklist)

- Pages (text and where image slots appear):
	- `src/pages/Home.jsx` — hero text, project highlights, photo slots. Look for `gallery-slot` and `project-image-slot` markers.
	- `src/pages/About.jsx` — brand and media gallery slots.
	- `src/pages/Architecture.jsx` — 5-layer architecture; each layer has a `gallery-slot` to place an illustration.
	- `src/pages/Kahuna.jsx` — platform page (OttoBot, KukaBot) with image slots.
	- `src/pages/Contact.jsx` — contact media slot.

- Components (3D and backgrounds):
	- `src/components/ArmViewer.jsx` — viewer that accepts `.urdf` + `.stl` files via file input. Use `public/models/` to host files for demo.
	- `src/components/ThreeBackground.jsx` — animated point-cloud background.

- Global styles and theme:
	- `src/index.css` — color variables, spacing, and layout. Edit `:root` variables to change the palette.

- Server for previewing built files:
	- `server.js` — simple Express static server. Edit comments at the top for quick hints.

How to add a picture to a page (step-by-step)

1. Put image file into `public/images/`, e.g. `public/images/hero-01.jpg`.
2. Open the page file where the placeholder appears (see checklist above).
3. Find the placeholder `div` with class `gallery-slot` or `project-image-slot`.
4. Replace the placeholder contents with an `<img>` element, for example:

```jsx
<div className="gallery-slot">
	<img src="/images/hero-01.jpg" alt="Hero image" />
	<small>Short caption</small>
</div>
```

Notes about image sizing and style

- Images are constrained by `.gallery-slot`, `.hero-panel img`, and `.project-image-slot` styles. Use images with aspect ratios close to the target (square / 4:3) for best results.
- The brand/logo is at `/logo.svg`. Keep that file as the single source of truth for your mark.

3D models & URDF

- `ArmViewer` accepts `.urdf` + `.stl` files via the file input in the viewer. For quick testing, place files in `public/models/` and use the browser file input to select them.
- The URDF loader matches filenames inside the URDF to uploaded STLs. If you host models, use the same basename as the URDF references.

Where to change colors

- Edit `src/index.css` near the top — the `:root` block contains `--primary`, `--secondary`, `--bg`, and other variables. Change those to update the whole site's palette.

Per-file quick pointers (these files contain a top comment explaining where to insert pictures):

- `src/pages/Home.jsx` — hero and project image slots (look for `Photo slot 01/02` or `project-image-slot`).
- `src/pages/About.jsx` — brand/gallery slots.
- `src/pages/Architecture.jsx` — per-layer gallery slots; good place to add illustrative diagrams for each layer.
- `src/pages/Kahuna.jsx` — platform gallery slots for OttoBot and KukaBot.
- `src/pages/Contact.jsx` — single media slot used for contact imagery.

If you want me to place example images in `public/images/`, tell me which image names you'd like and I can add low-res placeholders.

Testing and build

```bash
npm run build    # production build into /dist
node server.js   # serves /dist on PORT (defaults to 3000)
```

If you want a commit with example images and a PR-ready README, tell me what images to generate or where to fetch them from.


Quick start

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
npm run start
```

Where to add images

- Put your hero background at `public/images/hero-bg.jpg`
- Replace feature card image at `public/images/feature-accent.jpg`
- Project images go in `public/images/arm-1.jpg`, `mobile-1.jpg`, `kahuna-1.jpg`, etc.

Loading URDF / STL models into the interactive arm

- You can load your URDF and STL files at runtime using the "Load URDF / STL" button overlaying the arm in the hero.
- Select the URDF file and the associated `.stl` files (they can be in the same selection). The loader matches meshes by filename.
- Alternatively, copy your URDF/STL files into the project `public/models/` folder and adjust the URDF paths accordingly, then modify `ArmViewer.jsx` to fetch them by URL.

Notes

- The site uses a subtle, lazy-loaded Three.js background on the Home page. If you prefer no 3D, remove the `ThreeBackground` import in `src/pages/Home.jsx`.
- All pages use a dark theme; ensure your images have transparent or dark-friendly backgrounds for best results.

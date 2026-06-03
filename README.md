## Oluwakemi Ojegbile · Portfolio

Premium portfolio for **Senior Frontend Engineer & Team Lead** roles, built with **Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and next-themes**.

The site is optimised for remote-friendly SaaS and Fintech recruiters and hiring managers.

## Tech stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4, custom design tokens, CSS utilities
- **Animations**: Framer Motion (subtle scroll reveals)
- **Theming**: next-themes (dark mode default, light mode toggle)
- **Tooling**: ESLint, TypeScript, Yarn

## Local development

Install dependencies:

```bash
yarn
```

Run the dev server:

```bash
yarn dev
```

Then open `http://localhost:3000` in your browser.

## Project structure

- `app/layout.tsx` – global layout, fonts, theme provider, SEO metadata
- `app/page.tsx` – home page composition (all sections assembled here)
- `app/globals.css` – Tailwind setup, design tokens, global layout styles
- `components/layout` – `header` (sticky navbar) and `footer`
- `components/sections` – hero, about, impact, projects, principles, tech stack, testimonials, contact
- `components/ui` – shared primitives (buttons, badges, titles, pills, tech tags)
- `components/section.tsx` – scroll-reveal wrapper using Framer Motion
- `components/theme-provider.tsx` – wraps the app with `next-themes`
- `components/theme-toggle.tsx` – accessible dark/light mode toggle

## Deployment (Vercel recommended)

1. Push this project to a GitHub repository.
2. Go to Vercel and create a new project from that repo.
3. When prompted, keep the defaults:
   - **Framework**: Next.js
   - **Build command**: `yarn build`
   - **Install command**: `yarn`
   - **Output directory**: `.next`
4. Deploy. Subsequent pushes to `main` (or your chosen branch) will auto-deploy.

Update `metadataBase` in `app/layout.tsx` to match your live domain for best SEO and social previews.

## SEO & performance

- Title, description, Open Graph and Twitter metadata are configured in `app/layout.tsx`.
- Dark-first colour palette with strong contrast to support WCAG 2.1 AA.
- Smooth scrolling, reduced layout shift, and lightweight, targeted animations.
- No external UI frameworks; custom components tuned for this portfolio only.

## Customisation

- **Resume**: Replace `public/Oluwakemi-Ojegbile-Resume.pdf` with your latest résumé (or adjust the path in `contact-section.tsx`).
- **Case studies**: Edit the content in `components/sections/projects-section.tsx` to add more detail or new projects.
- **Testimonials**: Update placeholders in `components/sections/testimonials-section.tsx` with real quotes and names as you obtain permission.


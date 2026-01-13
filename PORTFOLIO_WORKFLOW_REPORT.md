# Magic Portfolio – Full Workflow & Customization Guide

This report explains how the project is structured, how each Next.js part works (App Router, routes, components, MDX content, API routes), and gives step‑by‑step instructions to customize it into your personal portfolio. It assumes basic familiarity with Node.js and Next.js.

---

## Overview

- Tech stack: Next.js App Router, React Server/Client Components, TypeScript, MDX, Sass, Once UI design system.
- Content-first: Pages pull text/images from `src/resources` and MDX files. Projects and blog posts are pure MDX.
- Styling: Controlled by Once UI tokens + a small custom CSS layer. Theme and visual styles are configurable via `src/resources/once-ui.config.ts` and persisted in `localStorage`.
- Routing: App Router folders under `src/app` map directly to routes; dynamic routes use folder parameters like `[slug]`.
- Data loading: MDX files are read at build/runtime on the server using `gray-matter` and rendered with `next-mdx-remote`.

---

## Project Structure (What lives where)

- `src/app/` – Routes and layout
  - `layout.tsx` – Global HTML/body structure, theme bootstrap script, background effects, header/footer, and the route guard wrapper.
  - `page.tsx` – Home page; renders intro, featured projects (`Projects`), latest blog posts (`Posts`), and newsletter.
  - `about/page.tsx` – About page content sourced from `src/resources/content.tsx`.
  - `work/page.tsx` and `work/[slug]/page.tsx` – Project list and project details (from MDX under `src/app/work/projects`).
  - `blog/page.tsx` and `blog/[slug]/page.tsx` – Blog list and post details (from MDX under `src/app/blog/posts`).
  - `gallery/page.tsx` – Photo gallery sourced from `src/resources/content.tsx`.
  - `api/*` – Password protection (`authenticate`, `check-auth`) and OG image helper routes (`og/*`) and RSS feed.
  - `not-found.tsx`, `robots.ts`, `sitemap.ts` – Standard Next.js special files.

- `src/components/` – Reusable UI
  - `Header.tsx`, `Footer.tsx` – Navigation + footer. Header reads `routes` and `display` from config; supports theme toggling and time display.
  - `RouteGuard.tsx` – Blocks disabled routes and protects selected routes with a password.
  - `Providers.tsx` – React providers for Once UI and any global context.
  - `mdx.tsx` – MDX rendering mapping (paragraphs, headings, code blocks, images, lists, etc.) using Once UI primitives.
  - `work/Projects.tsx`, `ProjectCard.tsx` – Project listing and card UI.
  - `blog/Posts.tsx`, `blog/Post.tsx`, `blog/ShareSection.tsx` – Blog listing and share utilities.

- `src/resources/` – Content and configuration
  - `content.tsx` – Your personal data: name, role, socials, home headline, about sections, gallery images.
  - `once-ui.config.ts` – Visual and feature configuration: theme, colors, fonts, background effects, visible routes, social sharing, base URL, password-protected paths, Mailchimp form.
  - `custom.css` – Small custom styles applied globally.
  - `index.ts` – Re-exports config and content for easy imports.

- `src/utils/` – Helpers
  - `utils.ts` – MDX loader (`getPosts`) that reads `.mdx` files and returns metadata/content.
  - `formatDate.ts` – Date formatter for posts.

- `public/` – Static assets (images, trademarks, OG images, project images).

- Root configs
  - `package.json` – Scripts and dependencies.
  - `next.config.mjs`, `tsconfig.json`, `biome.json`, `.eslintrc.json` – Build, TypeScript, formatting, linting.

---

## Routing & Rendering Flow (How Next.js pieces work)

- App Router
  - Each folder in `src/app` is a route. A file named `page.tsx` inside defines the UI for that route.
  - `layout.tsx` at `src/app/` wraps every route with shared UI (Header, Footer, Background) and the `RouteGuard` component.
  - Dynamic routes use brackets: `src/app/blog/[slug]/page.tsx`. `generateStaticParams()` returns the list of slugs to prebuild.

- Metadata & SEO
  - Each page exports `generateMetadata()` to generate SEO tags via Once UI’s `Meta.generate`. The global `baseURL` is defined in `once-ui.config.ts`.
  - Schema markup is rendered with Once UI’s `Schema` component.

- Server vs Client components
  - Files without `"use client"` are server components (default). They can read files (MDX) and call `getPosts` directly.
  - Components with `"use client"` (e.g., `Header.tsx`, `RouteGuard.tsx`) run in the browser and can access hooks like `usePathname`.

- MDX content
  - Posts and projects live as `.mdx` files. `src/utils/utils.ts` reads MDX via `gray-matter` to extract frontmatter (title, summary, images, etc.).
  - `CustomMDX` renders MDX using `next-mdx-remote` with a custom mapping to Once UI components.

---

## Password Protection & Route Enabling

- `RouteGuard.tsx` checks two things before rendering children:
  - Route enabled: `routes` object in `once-ui.config.ts` controls which base routes are visible (`"/", "/about", "/work", "/blog", "/gallery"`).
  - Password protection: `protectedRoutes` contains full paths to protect (e.g., a project slug). If protected, the guard shows a password form.

- Auth flow
  1. User navigates to a route.
  2. `RouteGuard` reads `routes` and `protectedRoutes`.
  3. If protected, it calls `/api/check-auth` to see if the session is already authenticated.
  4. If not, it renders a `PasswordInput` and posts to `/api/authenticate`.
  5. On success, it renders the page; otherwise it shows an error.

- To protect a page, add its full path to `protectedRoutes` and set `PASSWORD` in `.env` (see `.env.example`).

---

## Theming & Visual Style

- Theme initialization happens in `layout.tsx`: a small inline script reads defaults from `style` (brand, accent, neutral, etc.) and applies them to the HTML as `data-*` attributes. It then resolves saved theme from `localStorage`.
- `ThemeToggle` updates `data-theme` and writes overrides to `localStorage`.
- Background effects (mask, dots, grid, gradient, lines) are configured in `once-ui.config.ts` under `effects` and rendered by `Background`.

---

## Content Sources

- Personal details & site labels: `src/resources/content.tsx` (edit names, role, email, socials, headlines, about sections, gallery images).
- Routes & base URL: `src/resources/once-ui.config.ts` (toggle routes, set `baseURL`, fonts via `next/font`).
- Blog posts: `src/app/blog/posts/*.mdx` (frontmatter fields: `title`, `subtitle?`, `publishedAt`, `summary`, `image?`, `images[]`, `tag?`, `team[]`, `link?`).
- Projects: `src/app/work/projects/*.mdx` (same frontmatter fields as posts, used by `Projects` and `ProjectCard`).
- Static imagery: `public/images/...` (replace with your own assets).

---

## How Pages Compose Data

- Home (`src/app/page.tsx`)
  - Reads `home`, `about`, `person`, `routes` from resources.
  - Shows featured badge and headline; renders a slice of `Projects` and `Posts` components.

- Blog post page (`src/app/blog/[slug]/page.tsx`)
  - `generateStaticParams()` reads all MDX posts via `getPosts` to return slugs.
  - `generateMetadata()` builds SEO tags per post.
  - The page finds the post by `slug`, renders optional banner image, MDX content, and shows recent posts.

- Projects list (`src/components/work/Projects.tsx`)
  - Calls `getPosts(["src","app","work","projects"])`.
  - Sorts by `publishedAt` and slices via `range`.
  - Maps to `ProjectCard` with `title`, `summary`, `images`, and optional external `link`.

- Header (`src/components/Header.tsx`)
  - Reads enabled routes from `routes` to render navigation buttons.
  - Shows time and theme toggle when enabled via `display`.

---

## Editing & Customization (Step‑by‑Step)

1. Identity & labels
   - Edit `src/resources/content.tsx`:
     - `person`: name, role, email, avatar, timezone, languages.
     - `home`: `headline`, `subline`, `featured` link and label.
     - `about`: sections (intro, work, studies, technical skills) and images.
     - `social`: update links and mark essentials for About page.
     - `gallery.images`: replace with your own image paths under `public/images/gallery`.

2. Routes & base URL
   - Edit `src/resources/once-ui.config.ts`:
     - Set `baseURL` to your domain (e.g., `https://yourdomain.com`).
     - Toggle visibility of routes in `routes`.
     - Add any `protectedRoutes` (full paths) you want behind a password.
     - Optionally set `mailchimp.action` to your form URL.

3. Theming & visual style
   - In `style`: change `neutral`, `brand`, `accent`, `border`, `surface`, `transition`, `scaling`.
   - In `effects`: adjust `dots`, `gradient`, `mask`, `grid`, or `lines`.
   - In `custom.css`: add small global tweaks.

4. Blog posts
   - Create a new `.mdx` file under `src/app/blog/posts/`:
     ```mdx
     ---
     title: "My First Post"
     publishedAt: "2025-11-26"
     summary: "A short description"
     image: "/images/og/blog-my-first.jpg"
     ---
     
     Write MDX here. You can use Once UI components like <Grid />, <Media />, and code blocks.
     ```
   - The list will auto-update at `/blog`, and individual pages are at `/blog/<filename>`.

5. Projects
   - Create a new `.mdx` under `src/app/work/projects/` with similar frontmatter.
   - It appears on the Home and `/work` pages automatically, sorted by `publishedAt`.

6. Images & assets
   - Place images in `public/images/...`. Reference them by absolute path (e.g., `/images/projects/my-project/cover.jpg`).

7. Password protection
   - Add the full path (e.g., `"/work/my-secret-project"`) to `protectedRoutes`.
   - Create `.env` with `PASSWORD=your_password`. Restart dev server.

8. Newsletter
   - Set `mailchimp.action` with your Mailchimp form URL. The `Mailchimp` component renders the form.

9. Navigation
   - Header uses `routes` to show buttons. Toggle `display.themeSwitcher`, `display.time`, `display.location` in `once-ui.config.ts`.

10. Deploy
   - Update `baseURL` before deploying.
   - Build and start:
     ```powershell
     npm run build
     npm run start
     ```
   - Or export static HTML if your usage allows:
     ```powershell
     npm run export
     ```

---

## MDX Authoring Notes

- Supported elements: headings (`h1`–`h6`), paragraphs, images, code blocks, inline code, ordered/unordered lists, horizontal rules.
- Headings auto-generate anchors using a slugify helper; `HeadingNav` on the sidebar builds an in-page TOC.
- Use Once UI components directly in MDX (import-less via MDX mapping): `Heading`, `Text`, `Grid`, `Media`, `Card`, `Button`, etc.

---

## API Routes (Server functions)

- `api/authenticate` – Verifies password sent from `RouteGuard` and sets an auth cookie.
- `api/check-auth` – Checks if the auth cookie is present.
- `api/og/*` – Utilities to fetch and generate OG images via dynamic rendering.
- `api/rss` – Outputs RSS feed based on blog posts.

These routes run on the server edge/runtime depending on Next.js configuration and do not render UI.

---

## Common Custom Tasks

- Change site title/subtitle:
  - Edit `home.title`, `home.description`, and `home.subline` in `content.tsx`.

- Add social icons:
  - `src/resources/icons.ts` maps icon names; add your own and reference in `social` items.

- Hide Blog or Gallery:
  - Set `routes['/blog'] = false` or `routes['/gallery'] = false`.

- Change fonts:
  - `once-ui.config.ts` uses `next/font/google` (`Geist` and `Geist_Mono`). Replace with your preferred fonts.

- Adjust header buttons:
  - The header automatically shows/hides buttons according to `routes`. No extra work needed.

---

## Development Scripts

- `npm run dev` – Start Next.js dev server.
- `npm run build` – Build for production.
- `npm run start` – Start production server.
- `npm run export` – Export static site (if suitable).
- `npm run biome-write` – Format code with Biome.
- `npm run lint` – Run Next.js ESLint.

---

## Troubleshooting

- Node version warning for some dev tools: ensure Node `>=20.17` for `lint-staged`/`nano-spawn` warnings to disappear.
- Missing images: check your `public/images/...` paths; use leading `/`.
- 404 on routes: ensure `routes` enables them and the MDX files exist.
- Wrong base URL in social/OG links: set `baseURL` in `once-ui.config.ts`.

---

## Summary

You primarily customize this portfolio by editing two areas:
- Structured content and labels in `src/resources/content.tsx`.
- Visual and feature configuration in `src/resources/once-ui.config.ts`.

Then add or change MDX files for posts and projects. The rest of the UI is driven by these sources and will update automatically. If you need deeper changes, update components in `src/components` and pages in `src/app`—thanks to the App Router and Once UI, the architecture stays clean and predictable.

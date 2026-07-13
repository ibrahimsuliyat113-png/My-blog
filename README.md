# The Quiet Draft

A clean, minimal, content-focused blog built with [Astro](https://astro.build)
and Markdown content collections. It's fast, responsive, mobile-friendly, and
ships with light/dark mode.

## Features

- 📝 Write posts in plain Markdown — no database, no CMS
- 🏠 Homepage that lists posts as cards (title, excerpt, date, featured image), newest first
- 📄 A styled post page for each article with full typography
- 🌗 Dark mode toggle (remembers your choice, respects system preference)
- 📱 Fully responsive and mobile-first
- ⚡ Static output — deploy anywhere

## Getting started

You'll need [Node.js](https://nodejs.org) 18.20+ (Node 20+ recommended).

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
npm run build    # build the production site into dist/
npm run preview  # preview the production build locally
```

## ✍️ Adding a new blog post

Adding a post is just adding a file — no config to touch.

1. Create a new Markdown file in **`src/content/posts/`**, for example
   `my-new-post.md`.
2. Add the frontmatter block at the top (between the `---` lines):

   ```markdown
   ---
   title: 'My New Post'
   date: 2026-07-13
   excerpt: 'A one-sentence summary shown on the homepage card.'
   slug: my-new-post
   image: 'https://example.com/optional-image.jpg' # optional
   imageAlt: 'Describe the image for screen readers' # optional
   ---

   Write your post here in **Markdown**. Headings, lists, blockquotes,
   code blocks, links, and images are all styled for you.
   ```

3. Write the body of your post below the frontmatter in Markdown.
4. Save. If the dev server is running, the post appears immediately. Otherwise
   run `npm run build`.

That's it. The post is automatically added to the homepage (sorted by date,
newest first) and gets its own page at `/posts/<slug>`.

### Frontmatter fields

| Field      | Required | Description                                                        |
| ---------- | -------- | ------------------------------------------------------------------ |
| `title`    | ✅ Yes   | The post title.                                                    |
| `date`     | ✅ Yes   | Publish date (`YYYY-MM-DD`). Controls sort order.                  |
| `excerpt`  | ✅ Yes   | Short summary shown on the homepage card and used as the meta description. |
| `slug`     | ⬜ No    | Custom URL slug. Defaults to the file name if omitted.             |
| `image`    | ⬜ No    | URL or path to a featured image. Omit it and the card shows text only. |
| `imageAlt` | ⬜ No    | Alt text for the featured image (recommended when using `image`).  |

> **Tip:** To use a local image, drop it in the `public/` folder and reference
> it with a leading slash, e.g. `image: '/my-photo.jpg'`.

## Editing the About page and site name

- **About page:** edit `src/pages/about.astro` and replace the placeholder text.
- **Site name / branding:** the name "The Quiet Draft" lives in
  `src/components/Header.astro`, `src/components/Footer.astro`, and
  `src/layouts/BaseLayout.astro`. Update it in those spots.
- **Colors & fonts:** all design tokens live at the top of
  `src/styles/global.css`.

## Project structure

```text
src/
├── components/     # Header, Footer, PostCard, ThemeToggle
├── content/
│   └── posts/      # ← your blog posts (Markdown) live here
├── content.config.ts  # defines the posts collection + frontmatter schema
├── layouts/        # BaseLayout (shell) and PostLayout (article typography)
├── pages/
│   ├── index.astro       # homepage
│   ├── about.astro       # about page
│   └── posts/[...slug].astro  # generates a page per post
└── styles/
    └── global.css  # design tokens + base styles
public/             # static assets (favicon, images)
```

## Deploying

Running `npm run build` produces a static site in `dist/` that you can host on
Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any static host. Remember to
set the `site` value in `astro.config.mjs` to your production URL.

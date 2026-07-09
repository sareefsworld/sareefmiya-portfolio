# Rebuild Brief: "Sareef" Personal Portfolio Website

Hand this whole file to Claude Code as the build prompt. It is a full specification of an existing Framer site (a personal portfolio for a social media manager / content creator named Sareef), reverse-engineered directly from the live project so it can be rebuilt as a standalone web app.

## 1. Goal

Recreate this site as a production-ready web app (not in Framer). Match content, layout, typography, color, and motion as closely as described below. Where a detail isn't specified, make a reasonable choice consistent with the rest of the system (minimal, confident, dark-accent-on-light editorial/agency style).

## 2. Recommended stack

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS** for styling (the design uses a small, consistent token set — ideal for a Tailwind theme)
- **Framer Motion** for scroll/appear animations, the count-up stat numbers, and the curtain preloader
- A tiny local content layer (JSON/MDX files or a `lib/content.ts`) standing in for the CMS collections described in section 9 — no real backend needed
- Deploy target: Vercel (or any static/Node host)

If the user already has a stack preference, adapt the structure below to it — the content/design spec is stack-agnostic.

## 3. Design tokens

### Colors (light mode; site does not appear to use a dark mode toggle)

| Token | Value | Usage |
|---|---|---|
| White | `rgb(255,255,255)` | cards, form background, footer/CTA text on dark |
| Gray (page bg) | `rgb(245,245,245)` | page/section background |
| Body Color | `rgb(102,97,97)` | body copy, secondary text |
| Black | `rgb(10,10,10)` | headings, primary text, nav bg (dark chip) |
| Accent / Color 01 | `rgb(0,72,249)` | blue accent (rare use) |
| Accent / Color 03 | `rgb(249,69,45)` | orange-red accent — custom cursor dot |
| Color 04 (hairline) | `rgba(102,97,97,0.12)` | dividers/borders |
| Dark panel overlay | `rgba(0,0,0,0.68)` | Skills dark card background |

### Typography

Single font family: **Inter** (Google Font), weights 400/500/600. Use `font-feature-settings` for stylistic sets if easy (`cv03, cv04, cv09, cv11, blwf` were enabled in source — cosmetic, skip if not trivial in your stack).

Type scale (desktop → tablet → mobile, `fontSize` / `letterSpacing` / `lineHeight`):

- **Display Heading** (h1, weight 600): `144px / -2px / 1.1` → `80px / -2px / 1.1` → `45px / -1px / 1.1`
- **Heading 2** (h2, weight 600, balanced wrap): `85px / -2px / 1.1` → `56px` → `38px`
- **Heading 3** (h3, weight 600): `56px / -0.02em / 1.4` → `45px` → `36px`
- **Heading 3b** (h3, weight 600, secondary color): `64px / -0.02em / 1.2` → `48px` → `36px`
- **Heading 4** (h4, weight 500): `36px / -1px / 1.4` → `29px` → `24px`
- **Heading 4b** (h4, weight 600, white text): `28px / -1px / 1.4`
- **Heading 5** (h5, weight 500): `24px / -0.5px / 1.4` → `24px` → `20px`
- **Body 20 Regular/Medium** (weight 400/500): `20px / 0 / 1.7`
- **Body 18 Medium**: `18px / 0 / 1.7`
- **Body 16 Regular/Medium/Semibold**: `16px / 0 / 1.7`
- **Body 14 Regular/Medium/Semibold**: `14px / 0 / 1.7`

Breakpoints used throughout: **Desktop ≥1200px, Tablet 810–1199px, Phone ≤809px**.

### Spacing / shape

- Section vertical padding: roughly `80–160px` top/bottom, `30px` side gutters, content max-width **1200px** (centered container)
- Card radius: `16px`; large panel radius: `47px` (the dark Skills panel); pill/button radius: `8px`–`100px` (fully round for icon buttons)
- Standard section gap between title/content blocks: `80px`

## 4. Global motion system

Recreate with Framer Motion `whileInView` / `initial`/`animate` variants. All easing is spring-based, not linear.

- **Default section reveal**: elements fade + rise from `y: 60px, opacity: 0` → resting, triggered on scroll into view (`threshold ~0.5`), spring (`stiffness ~400, damping ~80`), not replayed once shown.
- **Side-entry reveal** (used for paired heading/subtext): left item enters from `x: -60px`, right item from `x: 60px`, opposite fades, staggered by ~0.2s.
- **Hero navbar entrance**: fixed navbar slides down from `y: -60px, opacity: 0` on page mount with a spring transition, **delayed ~2s** after mount (long, deliberate delay — feels intentional after the preloader finishes).
- **Hero background parallax**: hero section has a background image with a parallax scroll speed (~110%) and the whole hero area has a slower parallax layer (~60%) for depth.
- **Work cards**: each card fades/scales in from `scale: 0.8, opacity: 0` on mount, staggered per card (`0.2s, 0.4s, 0.6s` delays).
- **Testimonial/About image**: has a scroll-scrub scale effect — image scales from `1.4×` down to `1×` as it enters/leaves viewport (`styleTransformEffect`, trigger `onInView`, viewport `end`).
- **Stat counters**: numbers count up from 0 to their target value when scrolled into view (see section 6), plus the same fade+rise entrance as their wrapper.
- **CTA background flash**: the dark contact section has a subtle full-bleed flash/pulse effect (`scale 1 → 1.4`, opacity pulse, slow 3s tween) behind the form — decorative, skip if it complicates things.

### Preloader ("curtain" reveal)

A reusable **Pre-Loader** component with 6 numbered variants, each a full-bleed panel split into a `Top` and `Bottom` half with a shared `BG` fill. On trigger, the panel splits/wipes away using a `cubic-bezier(0.96,-0.02,0.38,1.01)` easing, `1s` duration with `0.5s` delay — a curtain-wipe transition. It's instantiated multiple times, stacked, layered over the hero at page load to create a staggered multi-panel reveal (like blinds opening) before the hero content is visible. Recreate as a simple staggered set of 3–6 full-screen colored panels that split open (translate up/down or clip-path wipe) on initial load, then unmount.

### Custom cursor

A small circular cursor-follower component with 2–3 states (`Primary`, `Hover`) using the accent orange-red color (`rgb(249,69,45)`), springs to the pointer position, and grows/changes on hover over interactive elements. Optional nice-to-have — implement with a fixed-position div tracking `mousemove`, hidden on touch devices.

## 5. Site map

| Path | Purpose |
|---|---|
| `/` | Home (fully specified below) |
| `/work` | Work/portfolio listing (CMS collection: `work-posts`) |
| `/work/[slug]` | Individual project detail page |
| `/about` | About page |
| `/blog` | Blog listing (CMS collection: `blog-posts`) |
| `/blog/[slug]` | Individual blog post |
| `/contact` | Contact page |
| `/terms-conditions` | Terms |
| `/privacy-policy` | Privacy policy |
| `/404` | Not found |

Only `/` (home) was inspected in full depth for this brief — build the other pages using the same design system (shared nav/footer, same type scale, same card/component patterns) and reasonable placeholder copy unless the user supplies real content.

## 6. Shared layout — Navbar & Footer

### Navbar (fixed, appears on every page via a shared layout/template)

- Fixed to top, `z-index` above content, background matches page background (`rgb(245,245,245)`), max width 1200px, horizontal padding, ~24px vertical padding
- Left: wordmark **"Sareef"** as text (Heading 4 style), links to `/`
- Center: nav links — **About, Works, Contact** (labelled "About / Works / Contact" in the live nav; adjust to real routes: `/about`, `/work`, `/contact`)
- Right: a rounded black pill button containing a hamburger icon (`98×58px`, `radius 8px`, black fill)
- Tapping the hamburger expands a full-viewport drawer below the bar (slides/grows open) listing the nav links again, larger, and toggles back to a "close" state on tap — implement as a simple animated mobile-style drawer usable at all breakpoints or just on mobile, your call
- Entrance animation: slides down + fades in ~2s after page mount (see section 4)

### Footer

- Large **"Sareef"** wordmark repeated, big display-scale text
- Row of nav links again (Home / Projects / About / Contact us / Terms & conditions style — mirror the top nav)
- Bottom row: `© 2026 sareef. All rights reserved.` on the left, `Terms and conditions` / `Privacy policy` links on the right
- Dark background section, white/light text

## 7. Homepage — section by section

Order top to bottom:

### 7.1 Hero

- Full-viewport height section (`100vh`), horizontal padding 30px, top padding 100px
- Background: full-bleed photographic image (`hbq3SbOn4jQhtMpGto06XnvpBOE.png` in the source — supply your own hero image) with a slow parallax scroll effect, slight overscale (110% height) so it can pan without exposing edges
- Small eyebrow line, top-left of the stacked content, Heading 5 size: **"Creating Visual Narratives that Speak to the Heart of Brands"** (max-width ~250px, wraps to multiple lines)
- Below it, a giant edge-to-edge headline reading **"Sareef"** — set with `font-size: auto-fit(100%)` equivalent (fluid text that scales to container width), weight 500, very tight letter-spacing (~ -7px at full size), gradient text fill from dark gray to transparent (`linear-gradient(0deg, rgb(120,120,120) 0%, transparent 100%)`) — gives a fading/embossed look
- The curtain Pre-Loader panels layer over this section on initial load (see section 4)

### 7.2 Social/status bar

Thin full-width bar directly under the hero, background `rgb(245,245,245)`, content max-width 1200px, single row, space-between:

- Left: **"Available For Work"**
- Center-left: a small social icon/text link (source shows a placeholder "Sv" link — replace with a real social icon or drop it)
- Center-right: a **"Scroll To View More"** button/link that smooth-scrolls to the `#work` anchor, with a down-chevron
- Right: **"©2026"**

### 7.3 Work / Projects grid ("Projects i worked")

- Section id/anchor: `work`
- Section title row (space-between, items end-aligned): left = H2 **"Projects i worked"** (enters from left), right = supporting paragraph (Body 20 Regular, max-width ~300px) — **"A curated collection of projects that showcase my approach to design blending creativity."** (enters from right, slight stagger)
- Below: a 2-row, 2-column-ish masonry of project cards pulled from the `work-posts` CMS collection (see section 9), alternating a wide card (~648px) and a narrow card (~476px) per row, 16px gap, each card fades/scales in staggered on mount
- Each card links to `/work/[slug]`

### 7.4 Stats row #1 (counters)

- Full-width row, 4 stat blocks, space-between, fades/rises in on scroll:
  1. **186** → suffix `k+` — "YouTube subscribers managed"
  2. **306** → suffix `k+` — "Instagram followers managed"
  3. **3** → suffix `+` — "Years of experience"
  4. **4** → no suffix — "Major platforms mastered"
- Numbers count up from 0 to target value when the row scrolls into view (Framer Motion `useMotionValue` + `animate` or a simple `requestAnimationFrame` counter), duration ~1–1.5s, ease-out

### 7.5 About Me

- A logo ticker (auto-scrolling marquee, ~60px/s leftward, pauses/slows on hover) showing tool logos the person uses: **Canva, CapCut, Claude, Shopify, YouTube, Meta** (source used the Framer "Logos" icon set — swap for real brand SVG logos, fade-out gradient mask on left/right edges of the ticker)
- Section heading: **"About Me"** (word "Me" in the secondary/gray body color, rest black)
- Two-column content: **left** a small square tile (`~420×420px` box) holding a 3×3 grid of rounded-square social platform icon buttons — **Facebook, YouTube, Instagram, Twitter, LinkedIn, WhatsApp, Pinterest, Snapchat, TikTok** — each icon on its own brand-colored rounded square. **Right**, a body-copy paragraph (Body 20 Regular):

  > "Social media manager and content creator with experience managing high-growth YouTube and Instagram accounts (200K+ YouTube subscribers and 300K+ Instagram followers). Skilled in short-form content strategy, audience growth, video editing, graphic design, website building, social media management, theme page creation and scaling, platform optimization, and viral content development. Experienced in handling creator accounts, improving engagement, and managing content performance across multiple platforms. Also proficient in using AI tools for content creation, automation, and workflow optimization to improve efficiency and creative output."

  > **Note:** the project's editable node tree still contains a leftover/unused "Testimonial Card" component (a portrait photo + a demo client quote: *"Norell completely transformed our brand..."*) sitting in this same section slot but not what's actually rendered live — it's dead template content the original author never fully removed. Don't rebuild it; use the icon-grid + bio layout above, which is what actually renders.

### 7.6 Skills (dark panel)

- Full-width dark rounded panel (`rgba(0,0,0,0.68)` fill, `47px` radius, ~73px padding), sits on top of the page background like a floating card
- Contains a **Service Container** component — an accordion/tab list with 4 rows, each row expandable, showing a numbered index and a detail panel on the active row:
  1. **"Social Media Growth & Management"** — badge "Growth & Management" — detail copy: "Growth & Management — I help businesses and creators grow their online presence by managing every stage of their social media strategy. From content planning and graphic design to video editing, publishing, and performance analysis, I create consistent, engaging content that drives audience growth and strengthens brand visibility."
  2. **"Brand Identity Design"** — badge "Role: Graphic Designer"
  3. **"Business Website Development"** — badge "Role: Website Designer"
  4. **"Skills Section"** — badges: "Creative", "Digital", "AI", "Tools & Platforms"
- Clicking/hovering a row expands it and swaps the right-hand detail text; only one open at a time (classic accordion)

### 7.7 Stats row #2

Same visual component as 7.4, different numbers:

1. **120** → `+` — "Brands empowered with strategic design"
2. **75** → `%` — "Average increase in user engagement"
3. **3** → `+` — "Years of experience"
4. **99** → `%` — "Project delivery satisfaction"

### 7.8 Video / showreel section

- Full-bleed autoplaying, muted, looping background video (cover-fit, no controls) inside a large rounded container
- Centered circular white "play" button (`88px`, blurred/glassy background) — clicking opens a **modal/lightbox overlay** (dark `rgba(0,0,0,0.8)` backdrop, dismissible) that plays a linked video (source pointed to a Google Drive link — swap for a real hosted video/YouTube embed)
- A small **"Watch now"** label sits near the button

### 7.9 Honors & achievements

- Section heading **"Honors & achievements"** ("achievements" in secondary gray)
- A supporting image/graphic and layout for awards/recognitions (source data was sparse here — treat as a simple image + heading + optional list/logos of honors; flesh out with real content if the user provides it)

### 7.10 Contact / CTA

Dark full-bleed section (near-black background, subtle animated glow behind the form):

- **Left card** (white, rounded 16px, ~512px max-width): heading **"Have a project in mind?"**, a form with 3 fields — Name (text), Email (email), Message (textarea) — each wrapped in a `<label>` with its own text label above the input, and a full-width **Submit** button below (button has distinct pending/success visual states)
- **Right column**: heading **"Get In Touch"** (white), a contact link block with phone `+971582821447` and email `Sareefmiya1717@gmail.com`, and a row of 3 social link buttons: **LinkedIn** (`https://www.linkedin.com/in/sareef-miya-25305a2a7/`), **Instagram** (`https://www.instagram.com/sareefz.17`), **WhatsApp** (`https://api.whatsapp.com/send?phone=971582821447`)

### 7.11 Footer

See section 6.

## 8. Reusable components to build

- `Navbar` (with mobile drawer)
- `Footer`
- `Button` (primary/dark pill button, used for submit + misc CTAs)
- `SocialLink` (icon + label pill, used in contact section)
- `SingleCounter` (animated count-up stat block: number + suffix + caption)
- `WorkCard` (project card: logo/image + title, two size variants — wide/narrow)
- `BlogCard` (mirror of WorkCard for `/blog`)
- `ServiceAccordion` / `ServiceTab` (the dark Skills panel accordion rows)
- `PricingCard` + `PricingContainer` (present in the source project's component library — only needed if a pricing section exists on another page; not used on the homepage)
- `ScrollButton` ("Scroll To View More" style anchor-scroll button with chevron)
- `Ticker` (auto-scrolling logo marquee with edge fade mask)
- `Preloader` (curtain-wipe reveal panels, section 4)
- `CustomCursor` (optional, section 4)

## 9. Content model (replaces Framer CMS collections)

Model these as two arrays of typed objects (JSON, MDX frontmatter, or a tiny `content.ts`) — 8 work items, 9 blog items in the source project.

### `work-posts` (8 items)

```ts
type WorkPost = {
  slug: string
  title: string
  number?: string        // e.g. display index "01"
  logo?: string          // image url, client/brand logo
  image?: string         // hero/cover image
  type?: string          // e.g. project category
  year?: string
  timeline?: string
  categoryImage01?: string
  categoryImage02?: string
  text?: string
  paragraph?: string     // rich text body for the detail page
}
```

### `blog-posts` (9 items)

```ts
type BlogPost = {
  slug: string
  title: string
  category?: string
  paragraph?: string     // excerpt
  image?: string
  content?: string       // rich text body
}
```

Detail routes: `/work/[slug]` and `/blog/[slug]`. The user doesn't have real copy loaded for most of these fields yet in the source — seed with placeholder content matching the "creative/branding" theme, or ask the user for their real project list.

## 10. Assets referenced in the source (fetch/replace as needed)

- Hero background: `https://framerusercontent.com/images/hbq3SbOn4jQhtMpGto06XnvpBOE.png`
- About/testimonial portrait (unused, see 7.5 note): `https://framerusercontent.com/images/D4A2RMGbdBshyg5iBHj6jDB0.jpg`
- Achievements image: `https://framerusercontent.com/images/KKf3ZgFejz6LrW37toV46nCxs.png`
- Showreel video: `https://framerusercontent.com/assets/XlVuXlkxIEOW1BfzSl1OfQlTpIk.mp4`
- Play-button icon: `https://framerusercontent.com/assets/WxOWoUKaL4fkgVlOKilQmfuNEwQ.svg`
- Work card sample images referenced from the original screenshot: sneaker product shot ("Step Into Style"), a burger/fast-food promo poster ("Subway Burger"), coffee packaging ("Drip"), a dessert/drink splash shot — these are placeholder project imagery; replace with the user's real project images

These are hosted on Framer's CDN and may not be reusable outside the project long-term — treat them as references for art direction, not final assets. Ask the user for their own images where it matters (hero, portrait, project covers).

## 11. What to build first (suggested order)

1. Scaffold Next.js + Tailwind + Framer Motion project, set up the Inter font and color/type tokens from section 3
2. Build `Navbar` + `Footer` + base layout
3. Build the homepage sections top to bottom (7.1–7.11), wiring up `SingleCounter`, `Ticker`, `ServiceAccordion` as you go
4. Add the content model + seed data (section 9), wire the Work grid to it
5. Add `/work/[slug]`, `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/terms-conditions`, `/privacy-policy`, `/404` using the shared layout and design tokens
6. Layer in motion (section 4) and the preloader/custom cursor last, since they're purely decorative and easiest to bolt on once structure is solid
7. Sanity-check responsive behavior at the three breakpoints (1200 / 810 / 390) called out in section 3

## 12. Things intentionally left open

- No dark-mode variant was found in the source — build light-only unless asked otherwise
- Several sections (Honors & achievements, most Work/Blog post detail content) had thin real content in the source project — flag these to the user rather than inventing extensive fake copy
- The Google Drive video link and Framer-hosted CDN assets should be swapped for assets the user actually owns before shipping

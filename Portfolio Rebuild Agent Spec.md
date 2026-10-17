# Portfolio Rebuild: Agent Spec

For Justin Chinonso's portfolio (Next.js, App Router). Hand this document to the coding agent as the source of truth. Rebuild the UI in place, keep existing deployment and domain, and keep all copy and project data that already exists on the current site (seeded in section 7).

## 0. Hard rules

- No emojis anywhere: UI, copy, commit messages, comments.
- No em dashes in any written copy. Use commas, periods or colons.
- No colorful or multi-hue gradients. Surfaces and text are flat colors. The only permitted gradient use is a functional edge fade (mask-image) to blend the avatar and images into the background.
- No generic hover effects: no plain scale-up, no plain shadow lift, no plain opacity fade as the only feedback. Use the hover systems defined in section 10.
- Navigation must never trigger a full page reload and must never flash white. Every route change is a fade out and fade in with a short slide (section 8).
- All works and professional experience content lives in `src/data/data.ts`. No hardcoded project or job strings inside components.
- Mobile first. Every component must work at 360px width and with touch only (no hover dependency for essential information).
- Respect `prefers-reduced-motion`: disable the WebGL animation loop, parallax and slide movement, keep simple opacity fades.

* The wave like dot animation (Signal Field) exists on the Home hero only. No other section or page renders it or any WebGL canvas.
* Every content block below the first screen, on every page, transitions in as the user scrolls to it (section 8).
* Never use thin, light, condensed, script or cursive type for the name or headings. The display face is heavy and upright (section 3).
* No status chip, availability badge or pulsing dot anywhere.

## 1. Design direction

Tone: quiet, precise, editorial, engineering-grade. The site should feel like a well-set technical dossier, not a template. Dark theme only (no light toggle in v1).

Visual ideas to carry through the whole site:

- Hairlines: 1px borders in a muted line color divide sections and frame cards. Layout is grid-based with visible structure.
- Registration marks: small corner ticks (like print crop marks) on cards and the avatar frame.
- Mono metadata: index numbers (01, 02), years, roles and tags are set in a monospace face, small and uppercase with wide tracking.
- One accent color used sparingly (copper), for focus states, active nav, the arrow button fill and crest points in the 3D field.
- Large, heavy, upright display type with the single emphasis word set in the accent color (no italics, no script or cursive faces), contrasted with a clean sans body.

## 2. Design tokens

Define as CSS variables in `globals.css` and expose through the Tailwind theme. Flat colors only.

```css
:root {
  --bg: #09090A;          /* near black, strictly neutral, no blue tint */
  --surface: #101012;     /* cards */
  --surface-2: #19191C;   /* raised or hovered surfaces */
  --line: #27272B;        /* hairlines */
  --text: #ECE8E0;        /* bone, warm off white (matches the mask in the avatar) */
  --muted: #8E8E96;       /* secondary text */
  --accent: #E07A3F;      /* copper, echoes the avatar skin tones */
  --accent-ink: #1A0E06;  /* text on accent fills */
  --focus: #E07A3F;
}
```

Background rule: the page is strictly neutral near black (`--bg` #09090A). No navy, slate or other colored tint in any grey. The avatar is adapted to the site, not the other way round: its navy background is removed (section 5), so the page color never has to match it.

Spacing and layout: 12 column grid, max content width 1240px, page gutters 20px mobile, 40px tablet, 64px desktop. Section vertical rhythm 96px mobile, 160px desktop. Radius: 2px on cards and buttons (near square, editorial). Avoid pill shapes except the status chip.

Add a very light film grain (static 3 to 4 percent opacity noise PNG as a fixed overlay with `pointer-events: none`) for a tactile feel. It is flat noise, not a gradient.

## 3. Typography

Load with `next/font` (self hosted, no layout shift).

- Display: Bricolage Grotesque, weight 700 (hero name, headings, large numerals). Heavy and upright, with tight tracking. No script, cursive or thin serif faces.
- Body and UI: Geist Sans.
- Labels and metadata: Geist Mono.

Scale (clamp based): hero name `clamp(3.25rem, 11vw, 9rem)` in weight 700 with tight leading 0.92 and letter spacing -0.03em, both words of the name upright and equally heavy, the second word in the accent color; section titles `clamp(2rem, 5vw, 4rem)`; body 16 to 18px with 1.65 leading; mono labels 12px, uppercase, letter spacing 0.08em.

Do not use Poppins, Inter or system default stacks as primary faces, and do not use Instrument Serif, Playfair or any thin, light, condensed or cursive looking face for the name or headings.

## 4. Icons

- UI icons: Phosphor Icons (`@phosphor-icons/react`), weight `light` at 20 to 24px, stroke feel matches the hairline aesthetic. Import individual icons only (tree shake).
- Brand and technology marks: Simple Icons via `react-icons/si` or the `simple-icons` package. Render every brand mark in a single color (`--muted`), and on hover switch to `--text`. Never show full color brand logos.
- Custom set (draw as inline SVG, 24px grid, 1.5px stroke, square caps): arrow-up-right (used on every external link and card), a small asterisk or crosshair used as a section marker, and a plus used on the registration marks. Keep these in `src/components/icons/`.
- Wrap all icons in one `Icon` component that sets size, stroke and `aria-hidden` by default.

## 5. Avatar handling

The avatar is a core brand element. The original navy background must never appear on the site. Justin approved removing it. Create these assets from the source image:

- `public/avatar/avatar-cutout.webp`: background removed, transparent, used in the hero and contact page.
- `public/avatar/avatar-square.webp`: the cutout placed on a flat #09090A background, used in circular crops (nav mark, footer, favicon).
- Favicon set generated from a tight crop on the face and mask, on the #09090A background: `src/app/icon.png` (512), `src/app/apple-icon.png` (180), `src/app/favicon.ico` (32 and 16). At 16px the mask and glasses must still read, so crop tight.
- `public/og.png` 1200 by 630: avatar cutout on flat `--bg` with the name set in the display face, no gradients.

Where it appears and how it behaves:

- Nav mark (replaces the text monogram): 36px circular crop. On hover an SVG ring draws around it (stroke-dashoffset animation, 500ms) in `--accent` and the avatar rotates -4 degrees with a spring.
- Hero: large cutout anchored to the bottom of the hero on the right (centered below the text on mobile). Add a thin offset outline rectangle behind it with registration marks. Two layer parallax driven by pointer position (avatar moves 8px, frame moves 16px in the opposite direction). On touch devices use device orientation off, parallax disabled, keep a slow 6 second idle float of 4px.
- Color treatment: at rest the avatar has a slight desaturation (CSS filter, no color tint), on hover or focus it returns to full color over 400ms. Do not use a gradient overlay. To blend the bottom edge into the page, apply `mask-image: linear-gradient(to bottom, #000 80%, transparent)`.
- Page loader: avatar circle scales in at center while a ring draws, then the loader splits and slides away (only on first visit per session, use `sessionStorage`).
- Contact page: smaller cutout beside the heading, same hover color return.
- Footer: 56px circular avatar with the sign off line.
- 404 page: avatar with a small speech label in mono.

## 6. Information architecture

Routes (App Router):

- `/` Home: hero, selected works (featured only, 4 max), experience timeline, stack, closing call to action.
- `/works` Index of all works with category filter and a view toggle (grid or index list).
- `/works/[slug]` Optional detail page, generated from `data.ts` (`generateStaticParams`). Build in phase 3. If a work has no `caseStudy` field the card links straight to its live URL.
- `/contact` Dedicated contact page.

Global chrome (rendered once in `layout.tsx`, never remounted on navigation): nav bar, grain overlay, page transition shell, footer.

Nav: left avatar mark and name, right text links (Home, Works, Contact) with the text roll hover (section 10), and a Hire Me button. On mobile: avatar mark and a Menu button that opens a full screen overlay with large display links that stagger in.

## 7. data.ts

Create `src/data/data.ts` with typed exports. Components import from here only. Seed with the current site content below.

```ts
export type Work = {
  slug: string;
  title: string;
  year: number;
  category: 'Fullstack' | 'Backend' | 'AI' | 'Web3';
  role: string;
  summary: string;
  stack: string[];
  url?: string;
  repo?: string;
  cover: string;          // /works/<slug>.png
  featured: boolean;
  caseStudy?: string;     // markdown or mdx path, enables /works/[slug]
};

export type Experience = {
  company: string;
  role: string;
  type: 'Full time' | 'Contract' | 'Freelance';
  location: string;
  start: string;          // 'YYYY-MM'
  end: string | null;     // null means present
  bullets: string[];
};

export const profile = {
  name: 'Justin Chinonso',
  title: 'Backend Engineer and Fullstack Developer',
  location: 'Nigeria',
  email: 'chinonsoali2005@gmail.com',
  summary:
    'Backend focused fullstack engineer with 4 years of experience building scalable APIs and web applications. Strong in Python, Django, FastAPI and Node.js, with hands on experience deploying production systems and integrating AI features.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/justinnonso05/', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/justin-chinonso', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:chinonsoali2005@gmail.com', icon: 'mail' },
  ],
  stats: [
    { value: '4+', label: 'Years experience' },
    { value: '10+', label: 'Projects shipped' },
    { value: '3+', label: 'Companies' },
  ],
};

export const experience: Experience[] = [
  {
    company: 'Regent Microfinance Bank Ltd',
    role: 'Backend Engineer',
    type: 'Contract',
    location: 'Remote',
    start: '2026-05',
    end: '2026-07',
    bullets: [
      'Engineered secure, scalable backend infrastructure and RESTful APIs with NestJS and Node.js for digital banking operations.',
      'Optimized database schemas, ran data migrations and integrated third party payment gateways, enforcing data encryption and role based access control.',
      'Collaborated on CI/CD pipelines, authored technical documentation and helped maintain high availability and code quality.',
    ],
  },
  {
    company: 'ULININ',
    role: 'Backend Developer',
    type: 'Full time',
    location: 'Remote',
    start: '2025-08',
    end: null,
    bullets: [
      'Built and maintained backend services for the Landmark University Student Portal and HR Management Portal using Express.js and Node.js, covering user management, authentication and system operations.',
      'Improved API performance and reliability by optimizing database queries, adding structured error handling and ensuring efficient data flow between services.',
    ],
  },
  {
    company: 'Klouto Social Media',
    role: 'Backend Developer',
    type: 'Full time',
    location: 'Remote',
    start: '2024-09',
    end: '2025-05',
    bullets: ['Built and maintained the REST APIs powering the Klouto mobile application.'],
  },
  {
    company: 'AFCFTA e-commerce',
    role: 'Backend Developer',
    type: 'Contract',
    location: 'Remote',
    start: '2024-01',
    end: '2024-06',
    bullets: ['Collaborated with the backend team on the APIs powering the AFCFTA e-commerce platform using FastAPI.'],
  },
  {
    company: 'Freelance',
    role: 'Fullstack Developer',
    type: 'Freelance',
    location: 'Remote',
    start: '2022-01',
    end: null,
    bullets: [
      'Designed and developed fullstack systems for clients using Django, FastAPI and Node.js.',
      'Built and optimized RESTful APIs with a focus on security, scalability and clean integration with frontend apps.',
    ],
  },
];

export const works: Work[] = [
  { slug: 'researchhub', title: 'ResearchHUB', year: 2026, category: 'Fullstack', role: 'Fullstack', summary: 'A real time collaborative research management platform for academic research.', stack: ['Express', 'Next.js'], url: 'https://res-crmp.justinch.dev/', cover: '/works/researchhub.png', featured: true },
  { slug: 'duespay', title: 'DuesPay', year: 2025, category: 'Fullstack', role: 'Backend', summary: 'Digital payment platform for organizations to manage dues collection, track member contributions and give treasurers and admins transparent reporting.', stack: ['React', 'Django'], url: 'https://nacos-duespay.vercel.app/', cover: '/works/duespay.png', featured: true },
  { slug: 'nacos-poll', title: 'NACOS Poll', year: 2025, category: 'AI', role: 'Fullstack', summary: 'AI integrated e-voting web app for the Faculty of Computing, University of Ibadan, with manifesto summarization and Q and A using LangChain and a vector database.', stack: ['Next.js', 'LangChain', 'Vector DB'], url: 'https://nacospoll.vercel.app/admin/login', cover: '/works/nacos-poll.png', featured: true },
  { slug: 'copi-research-hub', title: 'co-PI Research Hub', year: 2026, category: 'AI', role: 'Fullstack', summary: 'A unified workspace for the full research lifecycle: manage repositories, collaborate in real time and let an embedded AI principal investigator draft proposals and remember context.', stack: ['Next.js', 'AI', 'Web3'], url: 'https://res-hub-copi.justinch.dev/', cover: '/works/copi.png', featured: true },
  { slug: 'meloforge', title: 'MeloForge', year: 2026, category: 'Web3', role: 'Fullstack', summary: 'Track every listen, battle genre rivals, get AI song suggestions and mint your listening history as badges on Solana, powered by Google Gemini.', stack: ['Next.js', 'Solana', 'Gemini AI'], url: 'https://meloforge.vercel.app/', cover: '/works/meloforge.png', featured: false },
  { slug: 'lumen-blog', title: 'LUMEN Blog', year: 2024, category: 'Backend', role: 'Backend', summary: 'A custom blogging platform for the Department of Political Science at Obafemi Awolowo University, for articles, news and departmental updates.', stack: ['Django'], url: 'https://ifepolitikal.vercel.app/', cover: '/works/lumen-blog.png', featured: false },
];

export const skills = [
  { group: 'Backend', items: ['Python', 'Django', 'FastAPI', 'Node.js', 'Express', 'NestJS'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Vector DBs'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Swagger'] },
  { group: 'Cloud and DevOps', items: ['Docker', 'AWS', 'CI/CD', 'GitHub Actions'] },
  { group: 'AI', items: ['LangChain', 'Gemini API', 'Prompt Engineering'] },
];
```

The years, dates and categories above are placeholders to be corrected by Justin. Adding a project must only require appending one object to `works` and dropping a cover image in `public/works/`. Sorting, filtering, featured selection and the timeline all derive from this file. Add a small `src/lib/format.ts` for date range formatting and duration.

## 8. Page navigation and transitions

Goal: route changes feel like one continuous surface. Outgoing page fades to 0 while moving up 16px, incoming page fades from 0 while moving up from 24px. Persistent chrome (nav, canvas, grain) does not animate.

Preferred implementation: native View Transitions API.

- Use `next-view-transitions` (its `Link` and `useTransitionRouter`) so App Router navigations run inside `document.startViewTransition`.
- Name the page wrapper `view-transition-name: page` and keep nav and canvas outside it with their own names (or `view-transition-name: none` and excluded from the snapshot via `position: fixed` layers).
- CSS:

```css
::view-transition-old(page) { animation: page-out 320ms cubic-bezier(0.4, 0, 0.2, 1) both; }
::view-transition-new(page) { animation: page-in 520ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both; }
@keyframes page-out { to { opacity: 0; transform: translateY(-16px); } }
@keyframes page-in { from { opacity: 0; transform: translateY(24px); } }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(page), ::view-transition-new(page) { animation-duration: 1ms; transform: none; }
}
```

Fallback for browsers without View Transitions: a `template.tsx` that wraps children in a Motion (`motion/react`) element with the same enter animation. Enter only is acceptable in the fallback.

Shared element touch: the avatar mark and the page title use shared `view-transition-name` values so they morph rather than cut. Work cards on `/works` that open `/works/[slug]` should morph the cover image into the detail hero using a per-slug transition name.

After each navigation: scroll to top without smooth scrolling during the transition, move focus to the page `h1` for accessibility, and update the active nav indicator with a sliding underline (a shared layout element that travels between links, flat accent color).

Prefetch: keep default Next.js `Link` prefetching so transitions never wait on network.

Entrance choreography on every page load: headline lines reveal with a masked slide up (overflow hidden wrapper, 700ms, stagger 80ms), then the supporting content fades up with stagger 60ms.

**Scroll reveal (applies to the content of every page, not only Home).** Everything below the first screen stays hidden until the user scrolls to it, then transitions in. Build one `Reveal` component plus a `RevealGroup` for staggering, and use it for every section on Home, Works and Contact.

- Trigger: Motion `whileInView` or IntersectionObserver, `once: true`, with a bottom margin of -12% so an item starts animating when it is about 12 percent inside the viewport.
- Default motion: opacity 0 to 1 and translateY 28px to 0, 700ms, ease out expo.
- Variants: `mask-up` for headings (line by line inside a clipped wrapper), `clip` for images and covers (inset wipe from the bottom), `fade` for small text, `draw` for hairlines (scale from 0 to 1 along their axis).
- Grids and lists: stagger children by 70ms, capped at 6 children per batch so a late item never waits more than about 420ms.
- Timeline: the vertical hairline draws with scroll progress (`useScroll` and `useTransform`), and each node pops in as the line reaches it.
- Stats: numbers count up once when revealed.
- Works page: cards reveal as they enter, and after a filter change the new set re-reveals with the same stagger.
- Mobile: same motion with a 16px distance and 500ms duration.
- Reduced motion: opacity only, 200ms.
- Resilience: content must render visible by default and be hidden only after hydration, so nothing stays blank if JavaScript fails or the observer never fires.

## 9. Hero background (original, not the reference)

Do not use an ink splatter or paint stain. The concept for this site is the **Signal Field**, which suits a backend and API engineer.

**Scope: the Home hero only.** The Signal Field is rendered by the Hero component and nowhere else. Works, Contact and every Home section below the hero use the flat `--bg` with the grain overlay and hairlines. No other route or section mounts a WebGL canvas.

Concept: a wide field of fine points laid out on a plane and viewed at a shallow oblique angle. A slow noise function raises and lowers the points into drifting contours, like terrain made of data. Points are bone colored at low opacity. The highest crest points glow in the copper accent. Thin horizontal pulses travel across the field now and then, like requests moving through a system. The pointer creates a soft circular ripple that decays over about 1.2 seconds.

Implementation notes:

- Three.js with a single `THREE.Points` and a custom `ShaderMaterial`. Compute displacement in the vertex shader (simplex or value noise with a time uniform), so the CPU does no per point work. Pass `uPointer`, `uTime` and `uPulse` uniforms.
- Point grid: 220 by 120 on desktop, 110 by 60 on mobile. Point size attenuates with depth. Alpha fades toward the far edge and the screen edges to keep text readable.
- Camera: perspective, low angle, slight constant drift. As the user scrolls out of the hero, fade the canvas to 0 and push the camera back so the sections below read cleanly.
- Mounting: the canvas is a child of the Hero section (absolute positioned inside it, not a fixed layer in the layout). It unmounts when the user leaves Home, so no other route pays for it.
- Load with `next/dynamic` (`ssr: false`), render a static CSS dot grid placeholder until the first frame so there is no layout jump.
- Performance: cap devicePixelRatio at 1.75, pause the loop when the tab is hidden or the hero is offscreen (IntersectionObserver), no post processing, no shadows. Detect low power (`navigator.hardwareConcurrency <= 4` or a small viewport) and drop the point count again.
- Reduced motion: render one static frame, no loop.
- Keep the hero content readable: add a flat `--bg` colored vignette using a CSS mask on the canvas edges, not a colored gradient.

## 10. Components and hover systems

Build these as reusable components in `src/components/`.

**Text roll link** (nav links, footer links): each link is duplicated; on hover the original slides up and out while the copy slides in from below (clip with overflow hidden, 350ms, ease-out-expo). A 1px underline in accent scales in from the left only on the active route.

**Work card (the Dossier card)**: used on Home and Works.

- Structure: top row with mono index (01) and category, then the cover image in a 4:3 frame, then title in the display face, one line summary, tech tags in mono, and an arrow button at the bottom right.
- Registration marks: four small corner ticks on the card frame. On hover they extend inward by 6px.
- Cover reveal: at rest the cover is desaturated and shown through a clip-path inset (cropped to a letterbox strip). On hover the clip-path animates to the full frame like a shutter opening (500ms), and saturation returns.
- Arrow button: a 44px square with hairline border. On hover the accent fill wipes in from the bottom (flat, via a pseudo element scaled in Y), the arrow icon rotates from up right to straight right.
- Tag chips slide in with a 30ms stagger from 8px below.
- Touch behavior: no hover. The cover is shown fully revealed, tags visible, and the whole card is one tap target.
- Entrance: cards rise 24px and fade in with stagger as they enter the viewport.

**Index list row** (Works page list view): full width row with index, title in large display type, category, year, and arrow. Hovering a row dims sibling rows to 35 percent opacity and shows a floating preview image that follows the cursor with eased lag (lerp 0.12), clipped with a rounded-free inset reveal. On touch, rows expand inline to show the cover.

**Magnetic buttons**: primary buttons (Hire Me, Send message) drift up to 6px toward the pointer within a 60px radius, and a mono label under the cursor reads View or Send where relevant (custom cursor on desktop only, fine pointer media query).

**Experience timeline**: vertical hairline on the left with a node per role. The line draws as the section scrolls into view. Each role is a collapsible item: the header (company, role, dates, duration) is always visible, bullets expand with a height animation. The current role shows a pulsing accent node.

**Stack grid**: each group is a bordered cell. Tech marks are monochrome Simple Icons. On hover a mark shifts to `--text`, and its name slides in beneath it.

**Buttons**: primary is a flat accent fill with `--accent-ink` text. Secondary is a hairline outline that fills with `--surface-2` through a wipe on hover. Visible focus ring: 2px accent offset by 3px.

## 11. Page specs

**Home**

1. Hero: small mono line (location), the name in huge bold Bricolage Grotesque (Justin on the first line, Chinonso on the second in the accent color, both upright and heavy), title line, short summary, two buttons (View works, Get in touch), social icon row. Avatar cutout with frame on the right, Signal Field behind (hero only). Stats row (4+, 10+, 3+) in mono along the bottom hairline.
2. Selected works: featured works as a two column grid of Dossier cards (single column on mobile), with a View all works link.
3. Experience: the timeline described above, newest first.
4. Stack: the grouped grid.
5. Closing section: large display line inviting contact, an email link with the text roll effect, and a button to `/contact`.

**Works**

- Header with the page title, a count, and a filter bar built from the categories found in `data.ts` (hairline tabs with a sliding indicator).
- View toggle (grid or list) stored in `localStorage`.
- Filtering animates with layout transitions (Motion `layout` and `AnimatePresence`), cards reflow smoothly rather than jump.
- Each card opens the live project in a new tab, or `/works/[slug]` when `caseStudy` exists.

**Contact**

- Large headline, short paragraph, email as a big copyable line (copy to clipboard with a small inline confirmation in mono, no toast library).
- Form with name, email, message, floating mono labels, hairline inputs that draw an accent underline on focus. Submit through a Next.js route handler that sends via Resend or similar (env var for the key). Show inline success and error states, with validation by Zod.
- Social links as icon plus label rows with the text roll hover.
- Avatar cutout beside the form, no canvas.

## 12. Responsive behavior

- Breakpoints: 360 base, 640, 1024, 1440.
- Hero stacks on mobile: avatar first at 70 percent width cropped at the bottom edge with the mask fade, then text. Name scales with clamp so it never overflows.
- Nav collapses to avatar mark plus Menu button under 768px. Overlay menu has large display links, stagger reveal, social row at the bottom, closes on route change.
- Grids go from two columns to one under 768px. Index list rows collapse to two lines.
- Tap targets at least 44px. No horizontal scroll at any width.
- Test at 360, 390, 768, 1024, 1440 and on a real phone.

## 13. Performance and accessibility

- Use `next/image` for all images with explicit sizes and `priority` only on the hero avatar. Serve WebP or AVIF.
- Lazy load the 3D canvas and anything below the fold. Target Lighthouse performance 90 or above on mobile and LCP under 2.5s.
- Keyboard: every interactive element reachable with a visible focus ring, skip to content link, nav overlay traps focus and closes on Escape.
- Color contrast AA minimum for text on `--bg` and `--surface`.
- Hover only effects must have a focus equivalent and a touch fallback.
- Provide meaningful alt text for the avatar and covers. Decorative marks and the canvas are `aria-hidden`.

## 14. SEO and metadata

- Per route `generateMetadata`, title pattern `Page | Justin Chinonso`. Fix the canonical and Open Graph URL to the site domain (the current OG url points to the GitHub profile, correct that).
- Open Graph image `public/og.png`, Twitter card summary\_large\_image.
- Add JSON-LD `Person` schema on Home, `sitemap.ts` and `robots.ts`.
- Favicon files as described in section 5, plus `theme-color` set to `--bg`.

## 15. Suggested file structure

```text
src/
  app/
    layout.tsx            # fonts, nav, grain, footer
    template.tsx          # fallback page transition
    globals.css           # tokens, view transition CSS
    page.tsx              # home
    works/page.tsx
    works/[slug]/page.tsx # phase 3
    contact/page.tsx
    api/contact/route.ts
    icon.png  apple-icon.png  favicon.ico
    sitemap.ts  robots.ts  not-found.tsx
  components/
    chrome/  Nav.tsx  MobileMenu.tsx  Footer.tsx  Loader.tsx  StatusChip.tsx
    three/   SignalField.tsx  shaders.ts  (used by Hero only)
    ui/      Button.tsx  TextRoll.tsx  Magnetic.tsx  Icon.tsx  Reveal.tsx
    work/    WorkCard.tsx  WorkRow.tsx  WorkFilter.tsx
    sections/ Hero.tsx  SelectedWorks.tsx  Timeline.tsx  StackGrid.tsx  CTA.tsx
    icons/   (custom svgs)
  data/data.ts
  lib/format.ts  lib/motion.ts   # shared easings and durations
public/
  avatar/  works/  og.png  noise.png
```

Shared motion constants in `lib/motion.ts`: ease out expo `[0.16, 1, 0.3, 1]`, standard `[0.4, 0, 0.2, 1]`, durations 200 (micro), 350 (hover), 520 (enter), 700 (headline reveal).

## 16. Build order and acceptance

Phase 1: tokens, fonts, layout shell, nav, footer, `data.ts`, page transitions working on placeholder pages, favicon and avatar assets.

Phase 2: Home sections, Dossier card, Works page with filter and list view, Contact page and form, Signal Field.

Phase 3: `/works/[slug]` detail pages with shared element morph, loader, custom cursor, polish.

Acceptance checklist:

- Navigating between all routes never reloads or flashes, and the animation is a fade and slide in both directions, including browser back and forward.
- Adding one object to `works` or `experience` in `data.ts` updates Home, Works and the timeline with no other edits.
- No gradients, emojis or em dashes anywhere in the shipped UI or copy.
- Avatar appears as favicon, nav mark, hero, contact and footer, and visually blends with the background at each size.
- Hover effects match section 10 and each has a touch fallback.
- Works at 360px with no horizontal scroll, reduced motion respected, Lighthouse mobile performance 90 or above.
- The Signal Field renders on the Home hero only (no other route or section), pauses when offscreen and uses the lower point count on mobile.

* Every section below the first screen on every page reveals on scroll (once, with stagger) and stays visible if JavaScript fails.
* The name and headings use the heavy upright display face. No thin, script or cursive type anywhere, and no status chip or pulsing dot.

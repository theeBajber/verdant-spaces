## Goal
- Convert raw multi-page HTML for a luxury real estate brand (Verdant Spaces) into a functioning Next.js App Router website with Tailwind CSS v4.

## Constraints & Preferences
- Tailwind CSS v4 (`@theme inline` tokens, not `tailwind.config.js`).
- `next/font` for Google Fonts (Noto Serif, Manrope) — no CDN links.
- `next/image` with `priority` on hero images; `lh3.googleusercontent.com` allowed as remote pattern.
- `@phosphor-icons/react/dist/ssr` for icons (RSC-safe exports).
- Brand design system: emerald primary, terracotta secondary, cream surface, gold accent, Noto Serif headings, Manrope body.
- Header active route highlight with bottom border.
- Language switch cycles en → sw → en (Arabic removed).
- Email sending requires SMTP credentials in `.env.local`.
- No WhatsApp theme — chatbot branded as concierge with emerald/gold.

## Progress
### Done
- Installed dependencies: `motion`, `@phosphor-icons/react`, `nodemailer`, `@types/nodemailer`.
- Set up `app/globals.css` with full M3 design system tokens, `arched-frame` utility, dark mode tokens via `@media (prefers-color-scheme: dark)`, and reduced motion media query.
- Created shared components: `Header.tsx` (with mobile hamburger menu), `Footer.tsx`, `Chatbot.tsx`, `ContactForm.tsx`, `ShareButton.tsx`, `PropertyGallery.tsx`, `PropertiesList.tsx`.
- Built all pages: home, properties, property detail `[slug]`, our-story, contact, portfolio.
- Created full i18n system: `lib/translations/{en,sw}.ts` + `index.ts` (DeepStringify type), `lib/locale.ts` (cookie reader).
- Contact API route (`app/api/contact/route.ts`) using nodemailer with SMTP env vars.
- Language toggle: cookie-based, cycles en ↔ sw, calls `router.refresh()`.
- Chatbot: concierge-themed FAB, free-text input with keyword matching, inline contact form, posts to `/api/contact`.
- Contact form: client component, controlled inputs, submits to API, success/error states.
- Share button: `navigator.share()` with `execCommand('copy')` fallback and checkmark feedback.
- Property detail pages: full layout with gallery, description, features, CTA.
- Property gallery: `PropertyGallery` client component with `rounded-2xl` main image, `rounded-lg` thumbnails, prev/next arrows, 5s autoplay that resets on interaction.
- Context-aware enquiry links: service tiers and property cards pass `?subject=...&message=...` to contact page.
- Properties filters: `PropertiesList` client component with working location/type/price filter selects and "Refine Search" button.
- Responsiveness: hamburger menu, responsive text sizes (text-3xl md:text-4xl lg:text-h1), image heights (h-64 md:h-[500px]), button padding (px-6 py-3 sm:px-8 sm:py-4), amenity layout (gap-x-5 flex-wrap), chatbot fixed width (w-[calc(100vw-2rem)] sm:w-[380px]).
- Card shape: article gets `overflow-hidden arched-frame rounded-b-xl` so white background matches capsule image top, bottom has rounded corners. Removed tag badges. Cards are `flex flex-col` with `flex-1` on Link to keep bottom buttons aligned.
- Portfolio extracted to standalone `/portfolio` page with 9-project grid, Nav link added, footer link updated.
- Our Story page rewritten to talk about the platform/project instead of founder (both en & sw).
- All prices converted to KES (KES 38M, KES 32M, KES 18.5M), filter options updated accordingly.
- Chatbot: expanded to 14 canned responses with free-text input and keyword matching.
- Dark mode sweep: all hardcoded `text-white`/`bg-white`/`border-stone` etc. replaced with semantic design tokens (`text-on-primary`, `bg-surface-container-high`, `border-surface-container-highest`) with `dark:` variants for `prefers-color-scheme: dark` compatibility. Verified build passes.

### In Progress
- (none)

### Blocked
- (none)

## Key Decisions
- `DeepStringify<typeof en>` as Dictionary type to make both en/sw literal objects assignable without `as const` conflicts.
- Chatbot uses free-text input with keyword matching + inline contact form, posts to same `/api/contact` endpoint.
- Property data extracted to `lib/properties.ts` with `gallery: string[]` for multi-image support.
- Portfolio data extracted to `lib/portfolio.ts`.
- Filters operate client-side on static properties array (no backend needed).
- Language toggle uses `router.refresh()` for immediate server re-render.
- `arched-frame` uses `9999px` border-radius instead of `50%` to ensure consistent capsule shape across screen sizes.
- Dark mode uses CSS custom property overrides inside `@media (prefers-color-scheme: dark)` so all theme classes switch automatically.
- Hardcoded color classes (`bg-white`, `text-white`, `border-stone-100`) replaced with semantic tokens + `dark:` variants.

## Next Steps
- (none)

## Critical Context
- Next.js 16.2.9, Tailwind CSS v4, React 19.2.4.
- Routes: `/`, `/properties`, `/properties/[slug]`, `/our-story`, `/contact`, `/portfolio`, `/api/contact`.
- All routes dynamic (ƒ) due to `cookies()` from `next/headers`.
- Build passes with 0 errors, 0 warnings, 0 lint issues.
- `.env.local` requires `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL`.
- Arabic removed: no `ar.ts`, no Arabic in locale cycle.
- Dark mode implemented via `prefers-color-scheme` media query.
- Reduced motion implemented via `prefers-reduced-motion` media query.
- Chatbot uses `–` (en-dash) instead of `—` (em-dash) per em-dash ban.

## Relevant Files
- `lib/translations/en.ts`, `lib/translations/sw.ts`, `lib/translations/index.ts`: Full i18n dictionaries.
- `lib/locale.ts`: `getLocale()` helper reading `locale` cookie.
- `lib/properties.ts`: Shared property data with slugs, gallery arrays, features.
- `lib/portfolio.ts`: Portfolio project data.
- `app/api/contact/route.ts`: POST endpoint using nodemailer.
- `app/layout.tsx`: Root layout with Header, Footer, Chatbot, font loading.
- `app/page.tsx`: Home — hero, process, featured project, service tiers.
- `app/properties/page.tsx`: Thin server wrapper passing locale/dict to `PropertiesList`.
- `app/properties/[slug]/page.tsx`: Dynamic property detail page with gallery.
- `app/our-story/page.tsx`: Brand story — 3 blocks (platform-focused), quote section.
- `app/contact/page.tsx`: Contact hub with `ContactForm`, reads `searchParams`.
- `app/portfolio/page.tsx`: Portfolio showcase with 9-project grid and CTA.
- `components/Header.tsx`: Sticky nav with mobile hamburger menu, language toggle.
- `components/Footer.tsx`: Footer with portfolio, inquiries, privacy links.
- `components/Chatbot.tsx`: Concierge-themed chatbot with free-text input, keyword responses, contact form.
- `components/ContactForm.tsx`: Client form with state, API submission, success/error.
- `components/ShareButton.tsx`: Share/copy button with `navigator.share` + execCommand fallback.
- `components/PropertyGallery.tsx`: Image gallery with autoplay, prev/next, thumbnails.
- `components/PropertiesList.tsx`: Client component with filters, capsule-shaped cards, equal-height buttons.
- `app/globals.css`: M3 tokens, dark mode overrides, reduced motion, utilities.
- `next.config.ts`: Remote image pattern for `lh3.googleusercontent.com`.

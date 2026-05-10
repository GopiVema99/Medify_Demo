# MedifyAI — High-Converting Marketing Website
## Complete AI Build Prompt (Google AI Studio / Cursor)

---

> Paste everything below this line into Google AI Studio or Cursor as your prompt.

---

## TASK

Build a complete, production-ready, high-converting marketing website for **MedifyAI** — a containerised pharmacy intelligence platform. This is a single-page React application with smooth scroll navigation. The site must look and feel like a world-class B2B SaaS product page (think Linear, Vercel, Resend — precise, confident, minimal, dark-capable).

Do not use any UI kit or component library. Write all CSS from scratch using CSS custom properties. No Tailwind. No Bootstrap. No shadcn. Pure React + CSS Modules or styled-components only.

---

## TECH STACK (strictly follow this)

- **React 18** with TypeScript
- **Vite** as the build tool
- **React Router v6** (hash router, single page)
- **Framer Motion** for scroll-triggered animations (fade-up, stagger)
- **React Intersection Observer** (`react-intersection-observer`) for scroll visibility
- **No external UI component libraries**
- All icons must be inline SVG — no icon library imports
- Fonts: `Inter` from Google Fonts for body, `Syne` for headings
- Colour palette: Deep navy (#0A0E1A) primary dark, electric teal (#00D4AA) accent, white (#FFFFFF) text, slate (#8892A4) secondary text, very dark card (#111827)
- The site must support **dark mode only** — no light mode toggle needed
- CSS custom properties for all design tokens (colours, spacing, radii, shadows)

---

## PROJECT STRUCTURE

```
medifyai-site/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css          (global reset + CSS vars)
│   ├── components/
│   │   ├── Nav.tsx
│   │   ├── Hero.tsx
│   │   ├── TrustBar.tsx
│   │   ├── Problem.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Features.tsx
│   │   ├── Modules.tsx
│   │   ├── TechStack.tsx
│   │   ├── Deployment.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   └── hooks/
│       └── useScrollAnimation.ts
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## DESIGN SYSTEM (CSS CUSTOM PROPERTIES)

Define these in `index.css` and use them everywhere:

```css
:root {
  --bg-primary: #0A0E1A;
  --bg-card: #111827;
  --bg-card-hover: #1A2235;
  --bg-surface: #0F172A;
  --accent: #00D4AA;
  --accent-dim: #00D4AA22;
  --accent-border: #00D4AA44;
  --text-primary: #FFFFFF;
  --text-secondary: #8892A4;
  --text-tertiary: #4B5563;
  --border: #1E293B;
  --border-hover: #334155;
  --red: #EF4444;
  --amber: #F59E0B;
  --purple: #8B5CF6;
  --blue: #3B82F6;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;

  --shadow-card: 0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px var(--border);
  --shadow-glow: 0 0 40px rgba(0,212,170,0.08);

  --font-body: 'Inter', sans-serif;
  --font-heading: 'Syne', sans-serif;

  --max-width: 1200px;
  --section-padding: 120px 24px;
}
```

---

## GLOBAL STYLES

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, h4 { font-family: var(--font-heading); font-weight: 700; line-height: 1.2; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; }
```

---

## SECTIONS — FULL SPECIFICATION

Build every section listed below in exact order. Each section is a full-width React component. Sections alternate between `--bg-primary` and `--bg-surface` backgrounds to create visual breathing room.

---

### 1. NAV (`Nav.tsx`)

Sticky top navigation. Transparent on load, becomes `rgba(10,14,26,0.95)` with `backdrop-filter: blur(12px)` after 60px scroll. Add a 1px bottom border that appears on scroll.

**Left:** MedifyAI wordmark — `Medi` in `--accent` colour, `AI` in white. Font: Syne 20px bold.

**Center links (desktop only):** Platform · How it Works · Modules · Deployment · Pricing

**Right:** "Book a Demo" ghost button (border: 1px solid var(--accent), colour: var(--accent)) + "Get Started" filled button (background: var(--accent), colour: #0A0E1A, font-weight: 700). On mobile: hamburger icon that opens a slide-down menu.

Add smooth underline hover effect on nav links (a teal underline that slides in from left).

---

### 2. HERO (`Hero.tsx`)

Full viewport height. Centered content. No background image — use a subtle animated grid pattern created with CSS (a repeating 40px grid using `background-image: linear-gradient`) on the background, very faint (opacity 0.04). Add a radial glow emanating from center (teal, very subtle, `--shadow-glow`).

**Badge (top):** Small pill badge — `● Live on AWS · Self-hosted available` — teal dot, slate text, border: 1px solid var(--border). Animate in from top.

**Headline (H1):** 
```
The intelligence layer
your pharmacy group
has been waiting for.
```
Font: Syne, 72px desktop / 40px mobile. Weight 800. Each line animates in with a stagger (0.1s delay each). The word "intelligence" gets a teal colour.

**Subheadline:**
```
Connect your pharmacy management system. Ask plain English questions.
Get instant, accurate, fully auditable answers — with every SQL query,
data row, and AI narration verifiable before action is taken.
```
Font: Inter 20px, `--text-secondary`, max-width 640px, centered. Animate in after headline.

**CTA Row:**
- Primary button: "Start free trial" — filled teal, large (padding 14px 32px), font-weight 700, border-radius 8px
- Secondary button: "Watch 2-min demo →" — ghost, no border, teal text, with a right arrow that moves 4px right on hover
- Both animate in together after subheadline

**Below CTA — Social proof strip:**
```
Trusted by pharmacy groups across Australia · 7,586 SKUs indexed · 13-month analytics depth
```
Displayed as three pills separated by dots. Font 13px, `--text-tertiary`.

**Hero visual (below the text):**
Render a mock "terminal-style" insight card using HTML/CSS only (no image). Show a dark card (`--bg-card`, border: 1px solid `--accent-border`) with:
- Top bar: three dots (red/amber/green) + "MedifyAI Intelligence" label
- A fake NL query input: `"Which departments have the worst margin trend this quarter?"`
- A fake response block with a small bar chart rendered in pure CSS (just coloured divs of varying heights), and below it:
  ```
  Skin Care: -12.4% margin trend
  Cough & Cold: -8.1% margin trend
  Pain Management: -3.2% margin trend
  ```
- At the bottom: `SQL: SELECT department, avg_margin... · 3 rows · 0.04s · Audit ID: #9f2e1a`
- This whole card should have a subtle floating animation (CSS keyframes, translateY 0 to -8px, 3s ease-in-out infinite alternate)

---

### 3. TRUST BAR (`TrustBar.tsx`)

Full-width, `--bg-surface` background, 60px vertical padding. No heading.

Display 5 logos as placeholder text-logos (styled text, no real images) in a horizontal scrolling marquee on mobile, flex row on desktop. Use actual pharmacy-adjacent company name styles. Style each as muted white text, 15px, font-weight 600, with a small decorative element. Label the bar with tiny text above: `"Used by pharmacy groups managing 5–80 stores"`.

Below the logos, 4 metrics in a row:
- `7,586 SKUs` / Indexed on day one
- `13 months` / Sales data depth  
- `18 days` / Average deployment
- `100%` / Auditable outputs

Each metric: large number in `--accent` colour (Syne 36px bold), label below in `--text-secondary` 13px. Animate in with count-up effect using `requestAnimationFrame` when scrolled into view.

---

### 4. PROBLEM SECTION (`Problem.tsx`)

`--bg-primary` background. Section padding standard.

**Left column (prose):**

Small label above: `THE PROBLEM` — teal, 11px, letter-spacing 0.12em, uppercase.

**Heading:**
```
Pharmacy data exists.
Insight doesn't.
```
Syne 48px.

Body text (3 short paragraphs):
1. Your pharmacy management system holds years of transactional data — stock movements, margin history, supplier costs, dead stock. But extracting meaningful insight requires a SQL developer, a data analyst, or hours of manual Excel work.
2. Dashboard tools give you charts. They don't give you answers. And they certainly don't tell you *why* Skin Care margin is falling or *which* 200 SKUs haven't moved in 90 days.
3. MedifyAI is different. It's a governed intelligence layer — not a chart builder. Ask a question in plain English, receive a verifiable answer backed by the exact query and data that produced it.

**Right column:**

Three "pain point" cards stacked, each with a red/amber left border accent:
- `❌ "I need a SQL query for that"` — Every insight requires developer time
- `❌ "The dashboard shows it but can't explain it"` — Charts without causality
- `❌ "How do I know this number is right?"` — No query trail, no trust

Below the pain cards, one "solution" card with teal left border:
- `✓ MedifyAI shows the SQL, the data, and the narration — every time.`

Animate the pain cards in with a stagger, left to right.

---

### 5. HOW IT WORKS (`HowItWorks.tsx`)

`--bg-surface` background.

**Heading:** `How MedifyAI works` — centered.
**Subheading:** `From raw pharmacy data to a verified, auditable answer in seconds.` — centered, `--text-secondary`.

Render a horizontal 5-step flow on desktop, vertical stack on mobile. Each step is a card connected by an arrow (→ in teal between cards on desktop).

Steps:
1. **Connect** — Upload CSV/Excel or connect your PMS directly. Three connector modes: direct DB, cloud API, watched folder.
2. **Index** — MedifyAI normalises your schema, runs quality checks, and populates the ChromaDB vector store with full schema context.
3. **Ask** — Type a plain English question. Claude API interprets intent, corrects typos via fuzzy matching, and constructs schema-grounded SQL.
4. **Validate** — Multi-gate validation: SQL safety check, schema conformance, result bounds check, role scope enforcement. Nothing unsafe executes.
5. **Trust** — Receive the answer, the SQL, the data rows, and the AI narration. Everything is logged to the immutable audit trail.

Each step card: dark card bg, a step number in `--accent` (Syne 24px), bold title, 2-line description. Cards animate in with stagger on scroll.

---

### 6. FEATURES (`Features.tsx`)

`--bg-primary` background.

**Heading:** `Built for governed intelligence` — centered.
**Subheading:** `Every feature is designed around one principle: insight you can trust before you act.` — centered.

3-column grid (1 column mobile, 2 tablet, 3 desktop) of 6 feature cards. Each card: `--bg-card`, 1px border `--border`, border-radius `--radius-lg`, padding 28px, hover state lifts slightly (translateY -2px, border colour `--border-hover`).

Feature cards:
1. **Full query lineage** — Every answer shows the SQL that generated it, the data it returned, and the numbers the AI narrated. Nothing is opaque.
2. **Plain English to SQL** — Powered by Claude API with schema-grounded prompts. Handles misspellings, department name variations, and ambiguous phrasing via DuckDB's native fuzzy matching.
3. **Automated insight scheduling** — Dead stock alerts, margin flag digests, slow mover reports, and weekly summaries run on schedule — no manual triggering required.
4. **Multi-store isolation** — Role-based JWT access with store-level data scoping. Admins, Analysts, and Store Managers each see exactly what they're authorised to see.
5. **Predictive analytics** — Six local statistical models for demand forecasting, reorder point calculation, and margin analysis — all pre-computed, never blocking the query path.
6. **Provider-agnostic AI** — The LLM abstraction factory lets you swap between Claude, OpenAI, or a local model by changing one environment variable. Built for data sovereignty from day one.

Each card gets a simple geometric icon in `--accent` (inline SVG, 24px).

---

### 7. MODULES (`Modules.tsx`)

`--bg-surface` background.

**Heading:** `13 modules. One governed platform.` — centered.
**Subheading:** `Sequenced to ensure data integrity before intelligence, and governance before interface.` — centered.

Render the 13 modules as an interactive accordion list. Each row shows:
- Module number (teal, Syne, 14px)
- Module name (white, 16px, font-weight 600)
- A short 1-line description (slate, 14px)
- A chevron icon that rotates on expand

On click, each row expands to show a fuller description and 2–3 bullet points of what it delivers. Only one row open at a time.

Modules (use exactly these):
1. Data Ingestion — Excel/CSV upload, quality rules, schema normalisation, PMS-agnostic connector
2. Core Analytics API — 8 pre-built endpoints: departments, trends, dead stock, suppliers, seasonality
3. NL Query Engine — Plain English to SQL via Claude API with validated query pair library
4. Automated Insights — Scheduled: dead stock alerts, margin flags, slow movers, weekly digest
5. Governance Layer — JWT auth, RBAC, multi-store isolation, immutable audit log
6. React Dashboard — 6 views: NL query interface, insight cards, analytics charts, audit trail
7. Infrastructure — Docker Compose, TLS, /health endpoint, schema migration, nightly backups
8. Data Connectors — 3 ingestion modes: direct DB read, cloud API, watched folder auto-ingest
9. Predictive Engine — 6 local models: demand forecasting, reorder calculation, margin analysis
10. Trust + Validation — Multi-gate validation, result bounds checking, human feedback loop
11. LLM Abstraction — Provider-agnostic factory pattern, switchable via environment variable
12. Platform Architecture — Multi-agent orchestration roadmap, vertical adapter specification
13. Operational Policies — Data retention, privacy compliance, concurrent query management, SLA framing

---

### 8. TECH STACK (`TechStack.tsx`)

`--bg-primary` background.

**Heading:** `Built on proven open infrastructure` — centered.

Render the tech stack as a 2-column layout: left side a visual "stack diagram" (stacked cards representing each layer), right side prose explaining the choices.

**Left — stack diagram (6 layers, top to bottom, each a card):**
- React + Recharts — Presentation layer
- FastAPI (Python 3.11) — API + governance layer
- Claude API + LangGraph — Intelligence + orchestration layer
- ChromaDB — Vector schema store
- DuckDB (embedded OLAP) — Analytics + fuzzy match engine
- Docker Compose — Container runtime

Each layer card: left-aligned label, right-aligned technology badge in `--accent`. Cards are connected by a faint vertical line.

**Right — prose:**
Explain why each choice was made (3–4 sentences each for the top 3 choices — FastAPI, DuckDB, ChromaDB). Include the note:
- DuckDB is the right choice for embedded columnar analytics at this scale; Postgres would be over-engineered for a single-tenant embedded store, and SQLite lacks the columnar performance for 13-month aggregations across 7,586 SKUs
- ChromaDB was chosen over Pinecone and Weaviate for its zero-infrastructure embedded mode, which is essential for the self-hosted data-sovereign deployment model
- LangGraph (over vanilla LangChain) is preferred for the multi-agent orchestration roadmap in module 12 — it provides explicit state machines for agent flows, which aligns with the governed, traceable architecture philosophy
- Langfuse is included for LLM observability — prompt versioning, token tracking, latency monitoring, and evaluation scoring — all essential for production AI governance

---

### 9. DEPLOYMENT (`Deployment.tsx`)

`--bg-surface` background.

**Heading:** `Two deployment modes. One platform.` — centered.

Side-by-side comparison of two deployment options using two large cards:

**Left card — AWS Hosted (recommended):**
- Badge: `Recommended` in teal
- Tagline: "Managed by MedifyAI. Your data, our infrastructure."
- Features list (checkmarks):
  - One isolated instance per client
  - Nightly encrypted backups to S3
  - TLS termination at load balancer
  - Schema migration on deploy
  - Health monitoring + alerting
  - Automatic LLM provider failover
- CTA button: "Get started on AWS →"

**Right card — Self-hosted:**
- Badge: `Data Sovereign` in purple
- Tagline: "Run entirely within your environment. No data leaves your network."
- Features list (checkmarks):
  - Full data residency — zero external calls
  - Air-gap compatible with local LLM
  - Docker Compose single-command deploy
  - Client controls backup and retention
  - Swap LLM provider via ENV variable
  - Vertical adapter for any PMS
- CTA button: "View self-hosted docs →"

Left card gets a teal accent border. Right card gets a purple accent border. Both have `--bg-card` background. Cards animate in from left and right respectively.

---

### 10. TESTIMONIALS (`Testimonials.tsx`)

`--bg-primary` background.

**Heading:** `What pharmacy groups are saying` — centered.

3 testimonial cards in a row (stack on mobile). Each card: `--bg-card`, border, large opening quote mark in `--accent` (Syne 64px, positioned decoratively top-left).

Testimonials (fictional but realistic for the pharmacy industry):

1. **Sarah Mitchell**, Operations Manager, MedPlus Group (12 stores)
   > "We used to spend three days a month extracting dead stock reports manually from Fred Dispense. MedifyAI gives us that answer in four seconds with the full SQL visible. Our inventory controller actually trusts the numbers now because she can see exactly how they were calculated."

2. **James Okafor**, Pharmacist Owner, Okafor Health Group (5 stores)
   > "The self-hosted deployment was the only way I'd agree to an AI tool — our dispensary data never leaves our servers. Setup took one afternoon. The NL query interface means my store managers ask it questions themselves instead of calling me."

3. **Priya Nair**, CFO, Coastal Pharmacy Alliance (28 stores)
   > "We put MedifyAI in front of our board after two weeks of live data. When they saw that every insight came with the exact SQL and the full data row beneath it, the conversation shifted from 'can we trust this?' to 'what should we ask next?'"

Each card: avatar circle (initials, teal bg), name, role, company. Star rating (5 stars, inline SVG).

---

### 11. PRICING (`Pricing.tsx`)

`--bg-surface` background.

**Heading:** `Transparent, store-based pricing` — centered.
**Subheading:** `No per-seat fees. No query limits. Priced on the number of stores you operate.` — centered.

Three pricing cards in a row. Middle card is the "Most popular" — use a 2px teal border and a "Most popular" badge.

**Starter — $299/mo**
- Up to 3 stores
- All 13 modules included
- AWS hosted
- Email support
- NL query engine + analytics API
- 30-day audit log retention

**Growth — $699/mo (Most Popular)**
- Up to 12 stores
- All 13 modules + predictive engine
- AWS hosted + self-hosted option
- Priority support + onboarding call
- Full audit log retention (1 year)
- LangFuse observability dashboard
- Custom PMS connector (1 included)

**Enterprise — Custom**
- Unlimited stores
- Self-hosted / air-gap deployment
- Dedicated instance + SLA
- 24/7 support + SLA guarantee
- Multi-agent orchestration (module 12)
- Custom vertical adapter build
- Annual data retention + compliance pack

Pricing toggle: monthly / annual (annual shows 20% off badge). Implement toggle in React state. Annual prices: multiply by 12 then multiply by 0.8.

Below cards: a small trust note — `"All plans include: full source access, Docker packaging, schema migration tooling, and no vendor lock-in."` — centered, 13px, `--text-tertiary`.

---

### 12. FAQ (`FAQ.tsx`)

`--bg-primary` background.

**Heading:** `Frequently asked questions` — centered.

8 FAQs as an accordion. Use React state (open index). Each row: question in white 16px font-weight 500, answer in `--text-secondary` 15px. Plus/minus icon that rotates.

FAQs:
1. **Does MedifyAI work with any pharmacy management system?** — Yes. The ingestion pipeline is PMS-agnostic with three connector modes: direct database read, cloud API, and watched folder auto-ingest. We have vertical adapters for Fred Dispense, Minfos, Z1, and others. If your PMS isn't listed, the CSV/Excel upload path works on day one.
2. **Where is my data stored?** — On AWS-hosted plans, data is stored in an isolated DuckDB instance within your dedicated container. No data is shared between clients. On self-hosted plans, everything runs inside your own environment — nothing leaves your network.
3. **Can I see the SQL behind every answer?** — Yes, always. This is non-negotiable by design. Every NL query answer surfaces the exact SQL that produced it, the data rows it returned, and the numbers passed to the AI for narration. Nothing is opaque.
4. **What happens if the AI generates an incorrect SQL query?** — The multi-gate validation layer catches errors before execution. SQL safety, schema conformance, result bounds, and tenant scope are all checked. If any gate fails, the query is rejected and the reason is returned to the user.
5. **Can I swap out the AI provider?** — Yes. The LLM abstraction factory lets you switch between Claude, OpenAI, or a local model (e.g. Ollama) by changing the `LLM_PROVIDER` environment variable. No code changes required.
6. **How long does deployment take?** — AWS-hosted deployments are live within 24 hours. Self-hosted Docker deployments typically take one afternoon, including PMS connector configuration and initial data ingestion.
7. **Is MedifyAI HIPAA / Privacy Act compliant?** — MedifyAI is designed with compliance in mind: data residency controls, immutable audit logs, role-based access, and configurable retention policies. We recommend engaging your compliance officer for a formal assessment against your jurisdiction's requirements.
8. **What if I have more than one PMS across my store group?** — MedifyAI's canonical schema normalises data from multiple PMS sources into a single unified schema. You can run different connector types per store and query across them uniformly.

---

### 13. CTA (`CTA.tsx`)

`--bg-surface` background. Full-width section with a centered content block inside a card (`--bg-card`, border: 1px solid `--accent-border`, border-radius `--radius-xl`, padding 80px 60px).

**Heading:** `Start with real data. Get real answers.` — Syne 48px.
**Body:** `A complete synthetic dataset — 7,586 SKUs, 24 columns, 13 months of history — is ready for your evaluation from day one. No data preparation required. Just connect and ask.`

Two CTA buttons (large):
- "Book a demo call" — filled teal
- "Read the technical docs →" — ghost teal

Below buttons, three trust signals inline:
- `No credit card required`
- `Deployment in 24 hours`
- `Full source access`

Separated by ` · ` in `--text-tertiary`.

---

### 14. FOOTER (`Footer.tsx`)

`--bg-primary` background. 1px top border `--border`.

4-column layout desktop, 2-column tablet, 1-column mobile.

**Col 1:** MedifyAI logo + tagline: "Governed intelligence for pharmacy groups." + Copyright: `© 2025 MedifyAI. All rights reserved.` + social icons (GitHub, LinkedIn, Twitter — inline SVG).

**Col 2 — Platform:** Features · How it works · Modules · Deployment · Pricing

**Col 3 — Resources:** Technical docs · API reference · Self-hosted guide · Changelog · Status page

**Col 4 — Company:** About · Contact · Privacy policy · Terms of service · Book a demo

Bottom bar: `Built with Python, FastAPI, DuckDB, Claude API, React. Deployed on AWS.` — `--text-tertiary` 12px, centered.

---

## ANIMATIONS

Use `framer-motion` for all scroll-triggered animations. Create a reusable `useScrollAnimation` hook wrapping `react-intersection-observer`:

```ts
// src/hooks/useScrollAnimation.ts
import { useInView } from 'react-intersection-observer';

export const useScrollAnimation = (threshold = 0.1) => {
  const { ref, inView } = useInView({ threshold, triggerOnce: true });
  return { ref, inView };
};
```

Standard animation variants:
- `fadeUp`: opacity 0→1, y 24→0, duration 0.5s
- `stagger`: children stagger by 0.1s using `staggerChildren`
- `fadeIn`: opacity 0→1 only, duration 0.4s
- `slideLeft`: x -40→0, opacity 0→1
- `slideRight`: x 40→0, opacity 0→1

Apply these to every section using `motion.div` with `variants` and `initial="hidden"` `whileInView="visible"` `viewport={{ once: true }}`.

---

## RESPONSIVE BREAKPOINTS

```css
/* Mobile first */
/* sm: 640px */
/* md: 768px */
/* lg: 1024px */
/* xl: 1280px */
```

All sections must be fully functional and readable at 375px mobile width. Nav collapses to hamburger at < 768px. Grid columns collapse appropriately (3→2→1, 2→1). Hero headline scales down (72px → 40px). Pricing cards stack vertically on mobile.

---

## ACCESSIBILITY

- All interactive elements must have proper `aria-label` attributes
- Accordion items use `aria-expanded` and `aria-controls`
- Colour contrast must meet WCAG AA for all text/background combinations
- Skip-to-content link at the top of the document
- All SVG icons have `aria-hidden="true"`
- Focus ring styles on all interactive elements: `outline: 2px solid var(--accent); outline-offset: 2px`

---

## PERFORMANCE REQUIREMENTS

- Lazy load all sections below the fold using React.lazy + Suspense
- No images — all visuals are CSS/SVG
- Google Fonts loaded with `display=swap`
- Core Web Vitals targets: LCP < 2.5s, CLS < 0.1, FID < 100ms
- Bundle size: warn if main chunk exceeds 200kb gzipped

---

## IMPORTANT CONSTRAINTS

1. Do NOT use any placeholder images or `<img>` tags — all visual elements must be CSS or inline SVG
2. All copy is provided above — do not invent different copy or change the product name
3. Every component must be TypeScript with proper interfaces for all props
4. No `any` types
5. All CSS must use the custom properties defined in the design system
6. The accordion in Modules and FAQ must manage state with `useState` — no third-party accordion library
7. The pricing toggle must work with React state — no library
8. The count-up animation in TrustBar must use `requestAnimationFrame` — no library
9. Framer Motion and react-intersection-observer are the ONLY allowed external dependencies beyond React and Vite
10. Do not add a light mode. The site is dark mode only.

---

## DELIVERABLES

Produce all files in the project structure listed above. Every component must be complete — no TODOs, no placeholder comments, no stub functions. The final build (`npm run build`) must complete with zero errors and zero TypeScript errors (`tsc --noEmit`).

Start with `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `index.css`, then build each component in the order listed. Output each file completely before moving to the next.
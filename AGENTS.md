# AGENTS.md — AI Agent Guidelines & Architecture Manual

## Project: Ana-Catalina | Projects Hub

## Overview
**Projects Hub** (`projects.ana-catalina.com`) is Ana-Catalina's centralized portfolio and high-performance applications directory. Built as an interactive, keyboard-driven console/terminal interface paired with rich Bento-style GUI case studies, it showcases engineering work spanning desktop systems, native mobile applications, AI agents, and web tools.

---

## Tech Stack & Architecture

- **Framework:** [Astro 7](https://astro.build/) (Static Site Generation / Zero JS by default)
- **Runtime:** Node.js `>= 22.12.0` (LTS)
- **Bundler & Compiler:** Vite + Astro Rust Compiler
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (managed directly via `@tailwindcss/vite` plugin)
- **Content Management:** Astro Content Collections (`glob` loader + Zod schema in `src/content.config.ts`)
- **Typography:** JetBrains Mono (Console/Code), Outfit (Headings), Inter (Body)
- **Testing & Quality:** Vitest 4 (`astro/container` component tests) + ESLint 10 + TypeScript Strict
- **CI / Automation:** GitHub Actions (`.github/workflows/ci.yml`) on Node.js 22 LTS
- **Deployment:** Vercel (with `@astrojs/sitemap` and `@vercel/analytics`)

---

## Console Navigation & Categorization Model

The interactive terminal (`src/pages/index.astro`) simulates a Unix-style tree filesystem:

```text
~/projects-hub/
├── 📁 help/                 # Interactive guide and keyboard shortcuts
├── 📁 about/                # Developer background, goals, and AI-assisted workflow
└── 📁 proyectos/            # (or ~/projects in EN) Categorized projects directory
    ├── ▶ data-science/      # Data science, statistics, and analytics
    ├── ▶ ai-and-agents/     # AI systems, LLM agents, and MCP servers
    ├── ▶ software-engineering/ # Desktop, mobile, and web applications
    │   ├── ▶ desktop/       # Windows native desktop applications (WinUI 3/C#)
    │   ├── ▶ mobile/        # Native mobile applications (Android/Kotlin)
    │   └── ▶ web/           # Web applications and tools (Astro/TypeScript)
    └── ▶ archived/          # Historical projects (Proyectos anteriores)
```

### Key Navigation Behaviors
1. **Tree Exploration:** Seamless navigation using `[↑]` `[↓]`, entering folders or executing actions with `[Enter]` or `[→]`, and returning with `[←]`, `[Backspace]` or the virtual `..` folder item.
2. **Instant Search (`❯ find`):** Real-time filter typing in the prompt. Matches display full hierarchical lineage (e.g., `proyectos / data-science / ⚡ ./life-tracker-analytics.sh`) and can be launched immediately with `[Enter]`.
3. **Dual Interface:** Selecting any active script executes a transition animation (`./launch <id> --gui`) to the dedicated high-level case study page (`src/layouts/ProjectLayout.astro`).

---

## Content Collections Schema (`src/content.config.ts`)

Every project entry in `src/content/projects/{es,en}/*.md` must conform to the Zod schema:

```ts
{
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  githubUrl: z.string().optional(),
  liveAppUrl: z.string().optional(),
  websiteUrl: z.string().optional(),
  isLiveApp: z.boolean().default(false),
  technologies: z.array(z.string()).default([]),
  categories: z.array(z.string()).default([]),
  type: z.enum(["desktop", "mobile", "web", "ai", "data-science"]).default("desktop"),
  status: z.enum(["En Desarrollo", "Archivado", "Activo", "In Development", "Archived", "Active"]).default("Activo"),
  problem: z.string().optional(),
  solution: z.string().optional(),
  learnings: z.array(z.string()).default([]),
  websiteActionText: z.string().optional(),
  lastUpdated: z.coerce.date().optional(), // YYYY-MM-DD, shown on the case-study page
  product: z.object({ ... }).optional()     // end-user landing, see below
}
```

- **Version-Based Status Rule (`< 1.0.0`):** Any project whose semantic version is strictly less than `1.0` (e.g., `v0.1.0`, `v0.3`, `0.x`) MUST be assigned `status: "En Desarrollo"` (in `es`) and `status: "In Development"` (in `en`), NEVER `"Activo"` / `"Active"`. Only projects that have reached `v1.0.0` or higher (or unversioned production systems) qualify as `"Activo"` / `"Active"`.

---

## Product Landing Pages (`/p/<slug>/`)

Besides the case-study page (`/<slug>`), a project can have an end-user product landing, generated from the optional `product` block of its `es` and `en` entries and rendered by `src/layouts/ProductLayout.astro` (Pastel-Tech style, independent from the console and case-study styles).

- **Fields:** `tagline`, `intro`, `features[]` (`icon` is a `lucide-static` export name), `screenshots[]` (files under `public/product-screenshots/<slug>/`), `faq[]`, `platforms[]`, `downloadUrl`/`downloadLabel`, `links[]` (secondary CTAs; `#catalog` and `#quick-start` anchor into the page), `notice`, `catalog`, `codeSnippets[]`. Don't put version numbers in the copy — they go stale.
- **Routes:** `src/pages/p/[...path].astro` builds `/p/<slug>/` (es) and `/p/<slug>/en/` (en) for every non-archived entry with a `product` block. They are excluded from the sitemap; their canonical URL is the project's subdomain (`websiteUrl`).
- **Subdomains & DNS Setup (Vercel & Namecheap):** each `<slug>.ana-catalina.com` is attached to this Vercel project, and `vercel.json` maps `/` and `/en` on that host to the product routes. These are `routes` placed before `{ "handle": "filesystem" }` on purpose: plain `rewrites` run after static files, so `/` would serve the console.
  1. Add the `product` block to both language entries (`es` and `en`) and add the two host routes to `vercel.json`.
  2. Attach the subdomain in Vercel: run `vercel domains add <slug>.ana-catalina.com projects-hub` via Vercel CLI (or go to Vercel Dashboard -> project `projects-hub` -> **Settings** -> **Domains**).
  3. Retrieve the dedicated CNAME target from Vercel: run `vercel domains verify <slug>.ana-catalina.com`. Vercel does **NOT** use generic `cname.vercel-dns.com` for subdomains on this domain; it assigns a unique per-subdomain hash target under `vercel-dns-017.com` (e.g., `xxxxxxxxxxxxxxxx.vercel-dns-017.com`).
  4. Create the DNS record in Namecheap:
     - In Namecheap -> **Domain List** -> `ana-catalina.com` -> **Manage** -> **Advanced DNS**.
     - Under **Host Records**, click **Add New Record**:
       - **Type:** `CNAME Record`
       - **Host:** `<slug>` (only the subdomain prefix, without `.ana-catalina.com`)
       - **Target / Value:** the unique `<hash>.vercel-dns-017.com` provided by Vercel.
       - **TTL:** `Automatic` (or `1 min` for faster propagation).
     - Save changes with the green checkmark.
  5. Verification: run `vercel domains verify <slug>.ana-catalina.com` (or click **Refresh** on the Vercel domain card); within 1–2 minutes it turns green (`Valid Configuration`) and provisions the SSL certificate.
  6. `src/__tests__/product-pages.test.ts` fails if a routed subdomain has no bilingual product block, a product has no `downloadUrl`, or an archived entry still links to a live site.

---

## Design and Development Standards (Project Rules)

1. **Aesthetic & Micro-interactions:** Maintain a modern, clean, and appealing aesthetic ("Premium Design"). Prioritize smooth transitions, subtle console glowing states, and responsive fluid layouts.
2. **Internationalization (i18n):** Full bilingual parity in Spanish (`es`) and English (`en`).
   - Every language toggle interaction must synchronize with `localStorage.setItem('lang', 'es' | 'en')`.
   - Client-side language redirection must ONLY occur if a saved preference exists in `localStorage`. Never redirect based on `navigator.language` on first visit (preserves search engine indexing).
3. **Zero-JS SEO & Structured Data:**
   - Structured JSON-LD payloads (`@type: WebSite`, `Person`, and `SoftwareApplication`) must be generated server-side in `.astro` components via `<script type="application/ld+json" set:html={...}></script>`.
   - Never use client-side runtime libraries for SEO tag generation.
4. **Architectural SSOT (No Technical Docs in UI):**
   - Do NOT render or duplicate deep technical documentation or setup guides inside the portfolio UI.
   - The GitHub repository's `README.md` is the industry standard Single Source of Truth (SSOT) for technical details and architecture. The UI remains focused on high-level problem, solution, and key learnings.
5. **Cross-Project Visual Consistency (Header & Toggles):**
   - Header Layout: absolute positioning at `top-0 left-0 w-full` (with `pointer-events-none`), wrapping a container of `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` and `h-16` (64px) height with `flex items-center justify-between` and `pointer-events-auto` for child actions.
   - Language Toggle Dimensions: pill buttons styled with `w-10 sm:w-12 h-7 sm:h-8` and `text-[11px] sm:text-xs font-medium`.
6. **Mobile Performance & Touch Optimization:**
   - Touch Detection: Always use hardware pointer media queries (`@media (pointer: coarse)` for touch and `@media (pointer: fine)` for mouse/keyboard).
   - In detail pages, ensure clean scroll performance by clearing GPU boot animations (`animate-gui-boot`) client-side after mounting.
   - Every flex ancestor of an inner scroll area (`overflow-y-auto`) needs `min-h-0` or a `max-h-full` bound. Without one it grows to fit its content, the inner scroll never kicks in, and with `body` set to `overflow: hidden` a long list gets cut off on mobile. Add `overscroll-contain` so touch scrolling doesn't drag the page.
7. **Tailwind CSS v4 Integration:**
   - Tailwind is strictly loaded via `@tailwindcss/vite` in `astro.config.mjs`. Do NOT create legacy `postcss.config.mjs` or `tailwind.config.js` files.
8. **Commits Language Requirement:**
   - STRICTLY English for both the commit title (`feat: ...`, `fix: ...`) and the body text.
9. **Dev Server Fallback (Windows):**
   - If `npm run dev` encounters silent socket issues on Windows, the verified static fallback is `npm run build` followed by `npx serve dist -l 4321`.
10. **Runtime Engine Requirement (Node.js 22+):**
   - Astro 7 strictly requires Node.js `>= 22.12.0`. All local development environments, CI workflows, and container runtimes must use Node 22 LTS or newer to execute type-checking (`astro check`) and production builds.
11. **Mandatory Full Quality Gate (Lint + Type-Check + Test):**
   - In GitHub Actions CI (`.github/workflows/ci.yml`), `npm run lint` (`eslint .`) runs as a mandatory blocking gate auditing all JavaScript/TypeScript files, including workspace automation scripts in `.agents/skills/**/scripts/`.
   - Always execute `npm run lint` alongside `npm run type-check` and `npm test` before committing or pushing changes to prevent CI build breaks due to unused variables (`@typescript-eslint/no-unused-vars`).
12. **Automated Portfolio Sync & Subagent Orchestration (`hub-portfolio-auditor`):**
   - To audit and synchronize personal repositories, invoke the `hub-portfolio-auditor` agent (or use `npm run audit:projects` powered by `.agents/skills/hub-portfolio-sync-audit/`).
   - **Google Antigravity Runtime Execution Exception & Protocol:** Due to an inherent limitation in Google Antigravity CLI (`agy`), statically discovered named subagents (`TypeName: "hub-portfolio-auditor"`) are instantiated in a read-only tool sandbox, ignoring shell (`run_command`) and file modification tools (`write_to_file`, `replace_file_content`). Therefore, when delegating to `hub-portfolio-auditor` in Google Antigravity, the parent agent MUST dispatch it using either:
     1. **Pattern A (`define_subagent` registration):** Register the subagent dynamically using `define_subagent(name="hub-portfolio-auditor", enable_write_tools=true, enable_subagent_tools=true, enable_mcp_tools=true, system_prompt=...)` prior to calling `invoke_subagent`.
     2. **Pattern B (`TypeName: 'self'` inheritance):** Invoke via `invoke_subagent(TypeName="self", Role="Portfolio Auditor", Prompt="...", Workspace="inherit")`, inheriting the parent agent's full read/write/shell tool capabilities while maintaining clean subagent conversational isolation.
   - **Autonomous End-to-End Execution:** The `hub-portfolio-auditor` agent operates as a fully autonomous executor. It possesses direct capabilities to scan sibling directories (`Get-ChildItem`), copy project icons (`Copy-Item`), scaffold and edit bilingual entries in `src/content/projects/{es,en}/*.md`, execute local quality gates (`npm run lint; npm run type-check; npm test; npm run build`), stage and commit changes in English, push to remote (`origin main`), and verify live CI deployment (`gh run list`). It must never request manual user intervention for terminal operations.
   - To create or update a single entry, use `.agents/skills/hub-project-entry-update/` (the audit calls it per flagged project) following the **Mandatory Dual-Layer Audit (Case Study + Product Landing + SEO)**. Any content change or review of an entry must set `lastUpdated` to the current date in both `es` and `en`, since the page shows it to readers and the audit uses it as the review mark. All product landings must be audited with `npm run audit:landings` (`hub-audit-product-landing`).
   - An entry is stale when its source repo has a commit newer than its review date (the later of `lastUpdated` and the last commit of its `es` file). Only `Activo`/`Active` and `En Desarrollo`/`In Development` entries are monitored; archived ones are frozen, and more statuses can be added to the audit filter. If there are ever more than ~10 monitored entries, or you want alerts without running the audit by hand, the upgrade path is per-file pins plus a weekly workflow.
   - **Product Landing Pages & Subdomain Setup:** When auditing or adding projects, agents must evaluate whether each active project has or should have a Pastel-Tech product landing page (`product` block). If present or newly added, agents must ensure host routes exist in `vercel.json`, automatically provision the subdomain via `vercel domains add <slug>.ana-catalina.com projects-hub`, extract the assigned CNAME hash with `vercel domains verify <slug>.ana-catalina.com`, and report the Namecheap DNS record to the user.
   - Repository discovery must remain 100% path-agnostic (resolving sibling repos at `..` or `$env:REPOS_DIR`).
   - Personal portfolio audits MUST automatically ignore forks (`isFork: true` on GitHub API) and non-software repositories, focusing exclusively on original projects authored by the user.
13. **Content Scope & Length Guidelines (Product Pages vs. Case Studies):**
   - **Product Landing Pages (`product` block / `/p/<slug>/`):** Must remain concise, scannable, and up-to-date. Focus purely on end-user value propositions, key features, direct download/install actions, and brief introductory hooks. Never include lengthy setup tutorials or changelogs. Do not place hardcoded version numbers in marketing copy (they go stale).
   - **Project Case Studies (`src/content/projects/{es,en}/*.md`):** Can be more extensive than product landing pages, but must still have a bounded, digestible length. Emphasize the core problem, solution, key learnings, and primary technical capabilities. Deep setup guides, exhaustive architecture specs, and full documentation belong in the source repository's `README.md` (SSOT).
   - **Proportional Updates:** If upstream changes in a project are minor (e.g., routine patch, minor bug fix, dependency bump), do NOT rewrite or unnecessarily expand the copy. Simply verify that the existing description remains accurate and update `lastUpdated` (or version numbers in manifests/scripts if applicable) without adding unnecessary text.
14. **Dedicated AI Agents & Skills Suite (`hub-*`):**
    - The repository maintains specialized autonomous agents and skills in `.agents/` tailored for Google Antigravity (`agy`):
      - **`hub-portfolio-auditor`** (`.agents/agents/hub-portfolio-auditor.md`): Master orchestrator agent for scanning sibling repos, synchronizing icons, authoring bilingual case studies, and provisioning subdomains.
      - **`hub-dns-auditor`** (`.agents/agents/hub-dns-auditor.md`): Consistency auditor ensuring every custom subdomain has valid routes in `vercel.json`, registered status in Vercel, and functional CNAME configuration.
      - **`hub-portfolio-sync-audit`** (`.agents/skills/hub-portfolio-sync-audit/`): Audits sibling and remote repos via `npm run audit:projects`.
      - **`hub-project-entry-update`** (`.agents/skills/hub-project-entry-update/`): Standardized workflow to scaffold or refresh a single project entry and its product landing page.
      - **`hub-provision-subdomain`** (`.agents/skills/hub-provision-subdomain/`): Step-by-step procedure to add Vercel domains, map `vercel.json` routes, and extract unique Namecheap CNAME records.
      - **`hub-validate-parity`** (`.agents/skills/hub-validate-parity/`): Parity and compliance checker verifying bilingual symmetry, valid Lucide icon exports, and Zero-Flags compliance (`npm run validate:parity`).
      - **`hub-audit-product-landing`** (`.agents/skills/hub-audit-product-landing/`): Dedicated skill and automated audit script (`npm run audit:landings`) for validating product landing pages across SEO criteria (title and meta description lengths, Schema.org JSON-LD, canonical URLs, zero flags), upstream binary alignment (`package.json` `bin`), and runtime surface consistency (Desktop vs CLI).

---

## 🌐 Portfolio Ecosystem Architecture & Inter-Repository Contract

> **⚠️ Mandatory Cross-Repository Contract Synchronization Invariant:**
> All four repositories (`anacatalina-homepage`, `anacatalina-cv`, `projects-hub`, and `anacatalina-mcp`) form an integrated personal brand and engineering system. If an AI agent or developer modifies, expands, or updates this ecosystem contract, its data flows, architectural boundaries, or shared invariants in this file, **THEY MUST PROACTIVELY SYNCHRONIZE AND UPDATE THIS ENTIRE SECTION ACROSS THE `AGENTS.md` FILES OF ALL FOUR REPOSITORIES IMMEDIATELY**. Never leave any repository with a stale or conflicting understanding of the ecosystem.

### 1. Conceptual Architecture & System Topology

The ecosystem is not a collection of isolated sites; it is a unified, four-node distributed architecture under the apex domain `ana-catalina.com`:

```mermaid
flowchart TD
    subgraph RootGateway ["1. The Root & Navigation Gateway"]
        HP["anacatalina-homepage<br/><b>ana-catalina.com</b><br/><i>Hyper-minimalist entrance portal</i>"]
    end

    subgraph ShowcaseSiblings ["2. The Two Skill-Showcase Siblings"]
        CV["anacatalina-cv<br/><b>cv.ana-catalina.com</b><br/><i>Career Trajectory & Technical Skills SSOT</i>"]
        HUB["projects-hub<br/><b>projects.ana-catalina.com</b><br/><i>Engineering Showcase & Projects SSOT</i>"]
    end

    subgraph ProgrammaticAI ["3. The Programmatic AI Gateway"]
        MCP["anacatalina-mcp<br/><b>mcp.ana-catalina.com</b><br/><i>FastMCP Server & Dynamic Vacancy Fit Engine</i>"]
    end

    HP -->|"Primary Nav (CV)"| CV
    HP -->|"Primary Nav (Projects)"| HUB

    CV -.->|"Upstream data: Experience, Skills, Bio"| MCP
    HUB -.->|"Upstream data: Featured Projects Catalog"| MCP

    MCP -->|"Header link: System Root"| HP
    MCP -->|"Case study link: Ficha Técnica"| HUB
    HUB -->|"Live app link / Subdomains"| MCP
```

- **`anacatalina-homepage` (`ana-catalina.com`) — The Root Gateway:**
  The minimalist root portal that binds the entire system together. It serves as the primary entrance, welcoming visitors and directing them to the two core showcase dimensions (`CV` and `Projects`), while establishing the baseline design tokens and navigation patterns.
- **`anacatalina-cv` (`cv.ana-catalina.com`) — The Professional Trajectory Sibling:**
  Demonstrates skills through professional employment history, leadership roles (SimpliRoute, Fracttal), academic qualifications (Universidad de Chile), formal publications, and the canonical technical skills taxonomy. Single Source of Truth (SSOT) for biographical and employment data; generates the authoritative 2-page print PDF (`ACVC_es.pdf`, `ACVC_en.pdf`).
- **`projects-hub` (`projects.ana-catalina.com`) — The Engineering & Project Showcase Sibling:**
  Demonstrates skills through working systems, desktop/mobile/web applications, interactive case studies (Bento GUI + Unix terminal console), and dedicated product landing pages (`<slug>.ana-catalina.com`). SSOT for software project statuses, repositories, and technical deliverables.
- **`anacatalina-mcp` (`mcp.ana-catalina.com`) — The Programmatic AI Gateway:**
  Provides AI-native query access to the information maintained across both siblings (`cv` and `projects-hub`) via the official Anthropic Model Context Protocol (FastMCP over Streamable HTTP). Powers dynamic vacancy alignment evaluation (`evaluar_fit_puesto`), keyword search, and an interactive browser showcase (`/demo`).

---

### 2. Single Source of Truth (SSOT) Matrix & Data Flows

| Data Domain | Canonical SSOT Repository | Source Files | Downstream Consumers | Sync Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| **Personal Bio & Identity** | `anacatalina-cv` | `src/data/cv.ts` | `anacatalina-mcp` | Script `scripts/sync_mcp_data.py --sync` |
| **Employment History & Roles** | `anacatalina-cv` | `src/data/cv.ts` | `anacatalina-mcp` | Daily workflow `.github/workflows/upstream-drift.yml` |
| **Skills Taxonomy & Proficiency** | `anacatalina-cv` | `src/pages/index.astro`, `src/data/cv.ts` | `anacatalina-mcp` | Automated audit `python scripts/sync_mcp_data.py --audit` |
| **Print CV Artifacts (PDF)** | `anacatalina-cv` | `public/ACVC_{es,en}.pdf` | Direct downloads, recruiters | `npm run build:pdf` |
| **Software Projects & Repos** | `projects-hub` | `src/content/projects/{es,en}/*.md` | `anacatalina-mcp` | Script `sync_mcp_data.py` (Flagship projects frontmatter) |
| **Cross-Repo Activity Audit** | `projects-hub` | Local sibling scans (`../*`) | `projects-hub` catalog | Script `npm run audit:projects` |
| **Product Subdomains & CNAMEs** | `projects-hub` | `vercel.json` routes | Production users | Vercel DNS + Namecheap CNAMEs |
| **MCP AI Tools & Vacancy Match** | `anacatalina-mcp` | `server.py`, `models/cv.py`, `data/cv_data.json` | Claude, Gemini, Cursor, AI agents | Streamable HTTP `/mcp` |
| **Design System & Visual Tokens** | `anacatalina-homepage` | `docs/DESIGN_SYSTEM.md`, `src/styles/global.css`, `public/poppy-bg.svg` | `anacatalina-cv`, `projects-hub`, `anacatalina-mcp` | Weekly CI drift check (`design-system-drift.yml`) + local audits |

---

### 3. Shared Ecosystem Invariants & Cross-Project Contracts

Every repository in the portfolio must strictly adhere to the following universal invariants:

1. **Candidate Identity Invariants (Strict Anti-Hallucination):**
   - **Full Legal Name:** `Ana-Catalina Alejandra Villalobos Contardo`
   - **Professional Display Name:** `Ana-Catalina Villalobos Contardo`
   - **First Name:** `Ana-Catalina` (Always hyphenated. NEVER use unhyphenated "Ana Catalina").
   - **GitHub Handle:** `AnaCataVC`
   - **Current Headline:** `Data Scientist & Machine Learning Engineer` (Current SimpliRoute title: `Learning Engineer`, since Aug 2025).
   - **Primary Contact Email:** `anacatalina@outlook.cl` (Contact email is NEVER published on `anacatalina-homepage`; lives exclusively in `cv` and `mcp`).

2. **Unified Navigation Header & Actions Layout:**
   - Container: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` with fixed `h-16` (64px) height.
   - Positioning: `absolute top-0 left-0 w-full pointer-events-none` with `pointer-events-auto` on interactive children.
   - Visual Harmony: Clean brand monogram/logo on the left, action buttons / toggles on the right.

3. **Internationalization & Language Synchronization (`localStorage`):**
   - Symmetric bilingual parity across Spanish (`es`) and English (`en`).
   - Every language switcher interaction MUST store the user preference: `localStorage.setItem('lang', 'es' | 'en')`.
   - **SEO-Safe Redirection Invariant:** Never redirect on first page load based on `navigator.language`. Client-side redirections based on language preference must ONLY occur if a previously chosen setting exists in `localStorage`.

4. **Zero Flags Rule (Strict Documentation & UI Invariant):**
   - NEVER use country flag emojis (`🇺🇸`, `🇬🇧`, `🇪🇸`, `🇲🇽`, etc.) or flag graphics in UI, switches, badges, or documentation.
   - Flags represent sovereign states, not languages; terminal emulators, Windows shells, and XAML render them as broken letters (`[U][S]`) or tofu glyphs (`□□`). Always use ISO codes (`ES`, `EN`) or text labels (`Español`, `English`).

5. **Design Palette & Aesthetics (Pastel-Tech System):**
   - **Brand Core Palette**: Electric Violet (#8B5CF6 / #C49BFF in dark text), Crystal Aqua (#2EE6E5 / #A5F3FC).
   - **Pastel Support Tokens**: Pastel Lilac (`#CDB4F6`), Pastel Pink (`#FBCFE8`), Pastel Cyan (`#B2EFF7`), Pastel Blue (`#BCDFFB`), Pastel Mint (`#C8F3E0`), and Dark Canvas (`#1E1A2B` / `#0F172A`).
   - **Visual Brand Anchor**: 3D fluid glass 'AC' continuous tubular monogram with optical refraction and luminous specular highlights.
   - **Typography**: `Outfit` for geometric headings, `Inter` for crisp body copy, `JetBrains Mono` for code/specs.
   - **Zero Broken Mockups**: Every button, toggle, link, and interactive widget must be 100% operational in production.

---

### 4. This Repository's Role in the Ecosystem (`projects-hub`)

- **Component Classification:** The Engineering & Project Showcase Sibling (`projects.ana-catalina.com`).
- **Provided Interfaces & SSOT (Outputs):**
  - Canonical Single Source of Truth for software engineering projects, desktop/mobile/web applications, tech stacks, and live demo links (`src/content/projects/{es,en}/*.md`).
  - Terminal console navigation and Bento-style case studies (`/<slug>`).
  - Dedicated product landing pages (`/p/<slug>/`) and subdomain mapping (`<slug>.ana-catalina.com`) configured via `vercel.json` and Namecheap CNAMEs.
  - Upstream data provider for `anacatalina-mcp` (which consumes flagship project frontmatter via `scripts/sync_mcp_data.py`).
  - Cross-repository activity audit tool (`npm run audit:projects`) powered by `.agents/skills/hub-portfolio-sync-audit/`.
- **Consumed Dependencies (Inputs):**
  - Follows design tokens and aesthetic hierarchy established by `anacatalina-homepage`.
  - Links to candidate career trajectory and curriculum hosted on `anacatalina-cv` (`https://cv.ana-catalina.com/`).
  - Directs traffic to `anacatalina-mcp` (`https://mcp.ana-catalina.com/`) for AI agent connections and vacancy evaluations.
- **Inter-Repository Verification & Testing Procedures:**
  - Before modifying project frontmatter or content schemas, run `npm test`, `npm run type-check` and `npm run lint`.
  - If a flagship project's slug, tech stack, or URL changes in `src/content/projects/`, check downstream synchronization with `anacatalina-mcp` using `python scripts/sync_mcp_data.py --audit`.


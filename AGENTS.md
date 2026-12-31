# Agents Instructions

### Behavior Guidelines

- Replace template placeholders with concrete project values.
- Business_Domain_Language: `Spanish`.
- Chat responses should follow the user's language preference.
- Keep responses concise and explicit about assumptions.
- Ask focused closed questions only when a required value is missing.

### Environment

- **Agents_Folder**: `./.agents`
- **Product_Folder**: `./.product`
- **Source_folders**: `['/src']`
- **OS dev**: `Windows`
- **Terminal**: `PowerShell`
- **Git remote**: `https://github.com/AlbertoBasalo/aicode-academy.git`
- **Default branch**: `master`

### Folder structure
````text
.                         # Project root
├── AGENTS.md             # Main instructions for coding agents
├── .agents/              # Skills and agent configuration
│   └── skills/           # Custom skills used by the project
├── .product/             # Product docs and planning artifacts
│   └── specs/            # Product specifications
├── public/               # Static assets and Cloudflare Pages `_redirects`
├── src/                  # Astro source code
│   ├── components/       # Reusable UI components
│   ├── content/          # Community, legal, and home content
│   ├── layouts/          # Page layouts
│   ├── pages/            # Route files
│   └── styles/           # Styling assets
├── dist/                 # Build output
└── package.json          # Scripts and dependencies
````

### Naming Conventions

- Use conventional commits.
- Use branch prefixes: `feat/`, `fix/`, `chore/`.
- Keep generated artifact names short and readable.
- Keep source names consistent with Astro conventions (`pages`, `layouts`, `components`).

## Product

AI code Academy is a public marketing and community site built with Astro.

- Multi-page educational website (home, community, legal).
- Blog, courses, and remaining training messages live on [albertobasalo.com](https://albertobasalo.com); this repo keeps 301s in `public/_redirects` for `/`, `/community/...`, `/legal/...`, `/blog/...`, and `/cursos/...`.
- Static-first delivery with SEO-oriented build output.

## Technology

### `/src` Stack

- **Tier**: Frontend (static site generation)
- **Language**: TypeScript/JavaScript (Node.js runtime for tooling)
- **Framework**: Astro 7
- **Testing**: No automated tests configured yet (`bun run test` is a placeholder)
- **Storage**: File-based content in `src/content`
- **Security**: Static deployment model, dependency hygiene, and least-privilege publishing workflow
- **Logging**: Build and runtime logs through Astro CLI and hosting platform logs

- **Development workflow**:
  - Init: `bun install --frozen-lockfile`
  - Build: `bun run build`
  - Run: `bun run dev` (local), `bun run preview` (built output)
  - Test: `bun run test` (currently placeholder)
  - Lint: Not configured yet; add lint script before enforcing CI lint gate
  - Push to `master` for a Cloudflare Pages preview.
  - Release: Verify the preview of the intended commit. Fetch the remote and confirm local `master` matches it. Run `bun run release` to promote `master` to `production`.
  - Cloudflare Pages builds from source and publishes `dist/`. Do not commit `dist/`.
  - Keep `public/_redirects` (specific paths before any splat; no duplicates). Verify HTTP 301 redirects in preview and production for `/`, `/community/...`, `/legal/...`, `/blog/...`, and `/cursos/...`.

- **Folder structure**:
````text
src/
├── content.config.ts     # Content collections configuration
├── components/           # Reusable UI pieces
├── content/              # Markdown content (community, legal, home)
├── layouts/              # Shared page templates
├── pages/                # File-based routes
├── styles/               # Global and scoped styles
└── types/                # Shared type definitions
````

- **Agent Skills**:
  - `initialize`: Defines base paths, stack context, and AGENTS bootstrap.
  - `cosmic`: Applies futuristic sci-fi design direction for content and UI.

## Principles

1. Think Before Coding  
Surface constraints, trade-offs, and success criteria before implementation.
2. Simplicity First  
Choose the minimal change that solves the problem and keeps maintenance cost low.
3. Surgical Changes  
Edit only the files required for the task and avoid opportunistic refactors.
4. Goal-Driven Execution  
Implement, verify, and report outcomes with clear next actions when gaps remain.

> last updated: May 2026

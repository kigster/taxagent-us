# TaxAgent.US

Corporate tax strategy site for growing businesses, founders, and startups. Built with Next.js, TailwindCSS, and TypeScript. Compiles to a static site.

## Prerequisites

- Node.js 18+
- [just](https://github.com/casey/just) command runner

## Commands

| Command | Description |
|---------|-------------|
| `just install` | Install dependencies |
| `just dev` | Start development server (localhost:3000) |
| `just build` | Build static site to `out/` |
| `just serve` | Serve the static export locally |
| `just lint` | Lint the codebase |
| `just typecheck` | Check TypeScript types |
| `just clean` | Remove `.next` and `out` build artifacts |
| `just rebuild` | Clean + build from scratch |

## Deploy

The `out/` directory after `just build` is a fully static site. Deploy to any static host (Vercel, Netlify, S3, Cloudflare Pages, etc.).

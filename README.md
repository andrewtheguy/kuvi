# Kuvi App

The central hub and landing page for [kuvi.dev](https://kuvi.dev). This application serves as a portfolio and portal to various web applications and standalone utilities.

## Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS with modern design tokens
- **Routing**: [React Router](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or pnpm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd kuvi
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

To create a production build:

```bash
npm run build
```

### Formatting

Code is formatted with [Prettier](https://prettier.io):

```bash
npm run format        # rewrite files in place
npm run format:check  # report unformatted files without changing them
```

`.github/workflows/format.yml` runs `npm run format:check` on every push to `main` and on pull requests.

### Deployment

Cloudflare serves `build/client` as Workers static assets, with no Worker script; `wrangler.jsonc` says how. Workers Builds, connected to this repository in the Cloudflare dashboard, runs `npm run build` and `npx wrangler deploy` on every push to `main`.

## Project Structure

- `src/data.ts`: Contains the configuration for all projects, categories, and platforms displayed on the site. Update this file to add or modify entries.
- `src/root.tsx`: the shared layout (navbar and footer).
- `src/routes`: the home page and the platform pages (`/platform/web`, `/platform/standalone`).
- `src/meta.ts`: every page's meta tags, canonical URL and schema.org JSON-LD, which lists the page's projects.
- `public/robots.txt`: lets every crawler, search engines and named AI crawlers alike, index the whole site, and declares Content Signals allowing search, AI input and AI training. The build adds `sitemap.xml` and `llms.txt`, the site and its projects summarized for language models from the prerendered pages.
- `public/_headers`: tells Cloudflare to send `llms.txt` as UTF-8; without it browsers garble the dashes.

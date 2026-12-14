# WattReturn

Calculate real 2026 balcony solar & battery payback across 32 cities. Models 800W clipping, Battery vs No-Battery ROI, and 12-month kWh yield with zero signup.

**Live Web App:** [https://wattreturn.com/](https://wattreturn.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://wattreturn.com/mcp` (server card: `https://wattreturn.com/mcp/server-card`).
- **Multilingual Coverage**: Includes localized routes (`/ja/`, `/de/`, `/fr/`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://wattreturn.com/

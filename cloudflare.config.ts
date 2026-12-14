import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'wattreturn',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['wattreturn.com', 'www.wattreturn.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: 'b7a245bf-64b1-4fa9-b2ea-d0a6d56e4a28',
        name: 'wattreturn-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      // CREEM_WEBHOOK_SECRET: bindings.secret(), // Uncomment & bind real whsec_... in .env.secrets when Creem Live is enabled
    },
  },
});

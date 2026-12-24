// actualspirit.com: static Jekyll output from _site/, served on Cloudflare Workers Static Assets.
export default {
  worker: {
    name: "actualspirit",
    compatibilityDate: "2026-12-24",
    observability: { enabled: true },
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["actualspirit.com", "www.actualspirit.com"],
    workersDev: false,
  },
};

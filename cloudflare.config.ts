import { defineConfig } from "cf/config";

// The adapter adds the server entrypoint and the ASSETS binding itself.
export default defineConfig({
  worker: {
    name: "tenprinciples-design",
    compatibilityDate: "2025-11-25",
    workersDev: true,
    previewUrls: true,
    observability: { enabled: true },
    assets: { notFoundHandling: "404-page" },
    domains: ["tenprinciples.design"],
  },
});

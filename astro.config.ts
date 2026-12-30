import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    site: "https://sasnews.dev",
    server: { host: true },
    build: { inlineStylesheets: "always" },
    integrations: [sitemap()],
});

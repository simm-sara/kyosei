// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Endereço do site: domínio próprio https://crossfitkyosei.com.br (GitHub Pages com custom domain).
// O arquivo public/CNAME mantém o domínio configurado a cada deploy.
export default defineConfig({
  site: "https://crossfitkyosei.com.br",
  base: "/",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  build: { format: "directory" },
});

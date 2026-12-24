import { defineConfig, passthroughImageService } from "astro/config";
import react from "@astrojs/react";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import { SITE } from "./src/config";

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  integrations: [react(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [
        [
          remarkToc,
          { heading: "(table[ -]of[ -])?contents?|toc|tabla de contenidos" },
        ],
        [
          remarkCollapse,
          {
            test: "Table of contents|Tabla de contenidos",
            summary: (heading: string) =>
              /^tabla/i.test(heading)
                ? `Ver ${heading.toLowerCase()}`
                : `Open ${heading}`,
          },
        ],
      ],
    }),
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  scopedStyleStrategy: "where",
});

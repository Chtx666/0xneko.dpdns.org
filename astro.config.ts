import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { defineConfig, envField, svgoOptimizer } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "@/utils/transformers/fileName";
import config from "./astro-paper.config";
import { LOCALES } from "./src/i18n/locales";

export default defineConfig({
  site: config.site.url,
  integrations: [
    mdx(),
    sitemap({
      filter: page => {
        const { pathname } = new URL(page);
        // Legacy redirect stubs (pre-i18n URLs) must stay out of the sitemap.
        if (
          /^\/(posts|tags|about|archives|search|rss\.xml)(\/|$)/.test(pathname)
        ) {
          return false;
        }
        return (
          config.features?.showArchives !== false ||
          !pathname.endsWith("/archives/")
        );
      },
    }),
  ],
  i18n: {
    // Languages come from the single registry in src/i18n/locales.ts.
    // Every language is prefixed, so `defaultLocale` is only the value Astro
    // needs internally — it does not make that language the "main" one.
    locales: [...LOCALES],
    defaultLocale: LOCALES[0],
    routing: {
      prefixDefaultLocale: true,
      // Keep `/` free for the language entry page instead of auto-redirecting.
      redirectToDefaultLocale: false,
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [remarkCollapse, { test: "Table of contents" }],
        remarkMath,
      ],
      rehypePlugins: [rehypeCallouts, rehypeKatex],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});

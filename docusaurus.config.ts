import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";

const config: Config = {
  baseUrl: "/",
  favicon: "img/favicon.ico",

  future: {
    v4: true,
    faster: true,
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    // Enable Mermaid diagrams:
    // https://docusaurus.io/docs/markdown-features/diagrams
    mermaid: true,

    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },

  onBrokenAnchors: "throw",
  onDuplicateRoutes: "throw",
  organizationName: "hanabi",
  plugins: ["./plugins/hanabiDocusaurusPlugin/index.ts"],

  presets: [
    [
      "classic",
      {
        docs: {
          editUrl: "https://github.com/hanabi/hanabi.github.io/edit/main/",
          routeBasePath: "/", // Serve the docs at the site's root.
          sidebarPath: "./sidebars.ts",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  projectName: "hanabi.github.io",

  scripts: [
    // Font Awesome is used for the icons on the landing page.
    // https://fontawesome.com/kits/1932a73877/setup
    {
      crossorigin: "anonymous",
      src: "https://kit.fontawesome.com/1932a73877.js",
    },

    // We provide some keyboard shortcuts for easier navigation.
    "/js/hotkey.js",
  ],

  tagline: undefined,

  themeConfig: {
    algolia: {
      apiKey: "7e647fd7de142915da9f459b345dfca4",
      appId: "24AGYEOQ7J", // cspell:disable-line
      contextualSearch: false, // Enabled by default; only useful for versioned sites.
      indexName: "hanabi-conventions",
    },

    colorMode: {
      defaultMode: "dark",
    },

    docs: {
      sidebar: {
        hideable: true,
      },
    },

    navbar: {
      title: "H-Group Conventions",
      items: [
        {
          activeBasePath: "docs",
          label: "Beginner",
          position: "left",
          to: "beginner",
        },
        {
          activeBasePath: "docs",
          label: "Learning Path",
          position: "left",
          to: "learning-path",
        },
        {
          activeBasePath: "docs",
          label: "Reference",
          position: "left",
          to: "reference",
        },
        {
          activeBasePath: "docs",
          label: "Variant-Specific",
          position: "left",
          to: "variant-specific",
        },
        {
          className: "header-github-link",
          href: "https://github.com/hanabi/hanabi.github.io/",
          position: "right",
        },
        {
          className: "header-discord-link",
          href: "https://discord.gg/FADvkJp",
          position: "right",
        },
      ],
      logo: {
        alt: "H-Group Logo",
        src: "img/logo.png",
      },
    },
  } satisfies Preset.ThemeConfig,

  themes: ["@docusaurus/theme-mermaid"],
  title: "H-Group Conventions",

  // With the default (undefined), Docusaurus emits pages as "/path/index.html" but writes
  // canonical/sitemap/og URLs without a trailing slash, so GitHub Pages 301-redirects "/path" to
  // "/path/". The Algolia crawler then follows the sitemap into those redirects (whose canonical
  // points back at the redirecting URL) and drops every page, collapsing the index to 1 record.
  // Setting this to false emits "/path.html", which GitHub Pages serves directly at "/path" with no
  // redirect and no canonical mismatch, while keeping the same no-slash URLs (so relative links
  // resolve unchanged).
  trailingSlash: false,

  url: "https://hanabi.github.io",
};

export default config;

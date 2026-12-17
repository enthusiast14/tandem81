import { reading } from "./src/reading.js";
export default {
  plugins: [
    {
      name: "reading-mode",
      transformIndexHtml(html) {
        return html.replace("<!--TANDEM_READING-->", () => reading());
      },
    },
  ],

  base: "./",
  build: {
    target: "es2020",
    assetsInlineLimit: 100000,
    modulePreload: false,
    rollupOptions: {
      onwarn(warning, warn) {
        if (
          warning.code === "MODULE_LEVEL_DIRECTIVE" &&
          warning.message.includes("use client")
        )
          return;
        warn(warning);
      },
    },
  },
};

import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function siteUrlHtmlPlugin(siteUrl: string): Plugin {
  return {
    name: "site-url-html",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html.replaceAll("%VITE_SITE_URL%", siteUrl);
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

  return {
    plugins: [react(), tailwindcss(), siteUrlHtmlPlugin(siteUrl)],
    resolve: {
      alias: {
        "@quick": fileURLToPath(new URL("./src/quick", import.meta.url)),
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      port: 3000,
    },
    preview: {
      port: 3000,
    },
    build: {
      // Three.js is code-split and only loaded on routes that render 3D scenes.
      chunkSizeWarningLimit: 600,
    },
  };
});

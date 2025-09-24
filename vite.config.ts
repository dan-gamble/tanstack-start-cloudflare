import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";
import { devtools } from "@tanstack/devtools-vite";

export default defineConfig(({ mode }) => {
  const cloudflarePluginConfig =
    mode === "development"
      ? { inspectorPort: 9229, viteEnvironment: { name: "ssr" } }
      : { viteEnvironment: { name: "ssr" } };

  return {
    build: {
      rollupOptions: {
        external: ["solid-js", "solid-js/web"],
      },
    },
    server: {
      allowedHosts: true,
      port: 8080,
    },
    plugins: [
      devtools(),
      cloudflare(cloudflarePluginConfig),
      tsConfigPaths(),
      tanstackStart(),
      viteReact(),
    ],
  };
});

import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  server: {
    port: 3000,
  },
  optimizeDeps: {
    exclude: ["fsevents"],
  },
  environments: {
    ssr: {
      build: {
        rollupOptions: {
          preserveEntrySignatures: "strict",
        },
      },
    },
  },
  plugins: [
    cloudflare({
      viteEnvironment: { name: "ssr" },
      experimental: {
        remoteBindings: true,
      },
    }),
    tsConfigPaths(),
    tanstackStart(),
    viteReact(),
  ],
});

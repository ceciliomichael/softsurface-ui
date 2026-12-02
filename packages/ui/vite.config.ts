import { defineConfig } from "vitest/config";
export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
      cssFileName: "styles",
    },
    rollupOptions: { external: ["react", "react-dom", "react/jsx-runtime"] },
    cssCodeSplit: false,
  },
  test: { environment: "jsdom" },
  plugins: [
    {
      name: "preserve-client-boundary",
      renderChunk(code, chunk) {
        return chunk.isEntry ? '"use client";\n' + code : null;
      },
    },
  ],
});

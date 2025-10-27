import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "index.ts",
    "auth/auth-options": "auth/auth-options.ts",
    "auth/session": "auth/session.ts",
    schema: "schema.ts",
    crypto: "crypto.ts",
    helpers: "helpers.ts",
  },
  format: ["esm"],
  dts: false,
  sourcemap: true,
  clean: true,
  outDir: "dist",
  external: ["react", "react-dom", "next"],
});

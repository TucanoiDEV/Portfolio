import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Unity WebGL exports are generated bundles, not source.
    "public/builds/**",
  ]),
  {
    rules: {
      // Covers are remote GitHub social cards and local SVG key art; plain
      // <img> keeps them off the optimizer and out of next.config allowlists.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;

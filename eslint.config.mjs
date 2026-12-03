import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([
    // Same ignores eslint-config-next uses by default.
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Claude Code keeps other checkouts of this repo here.
    ".claude/**",
  ]),
]);

export default eslintConfig;

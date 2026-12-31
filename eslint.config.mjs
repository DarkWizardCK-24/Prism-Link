import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * Code only depends on the layers below it: lib < hooks and context < components < features < app.
 * This keeps shared code free of feature details.
 */
const layer = (folders, forbidden) => ({
  files: folders.map((folder) => `src/${folder}/**/*.{ts,tsx}`),
  rules: {
    "no-restricted-imports": [
      "error",
      { patterns: [{ group: forbidden.map((folder) => `@/${folder}/*`), message: "This layer can't depend on a higher one. See Project structure in the README." }] },
    ],
  },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  layer(["lib"], ["hooks", "context", "components", "features", "app"]),
  layer(["hooks", "context"], ["components", "features", "app"]),
  layer(["components"], ["features", "app"]),
  layer(["features"], ["app"]),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

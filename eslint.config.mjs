import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import simpleImportSort from "eslint-plugin-simple-import-sort";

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
  ]),
  eslintPluginPrettierRecommended,
  {
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/consistent-type-imports": "error",
      "simple-import-sort/exports": "error",
      "simple-import-sort/imports": "error",
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
          tailwindStylesheet: "./src/app/globals.css",
          tailwindFunctions: ["clsx", "cva", "cn"],
          tailwindPreserveWhitespace: false,
          plugins: ["prettier-plugin-tailwindcss"],
        },
      ],
      "no-console": "warn",
    },
  },
]);

export default eslintConfig;

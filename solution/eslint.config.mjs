import js from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig({
  files: ["**/*.{js,ts,tsx}"],
  ignores: [
    "**/node_modules/**",
    "**/dist/**",
    "**/.turbo/**",
    "pnpm-lock.yaml",
  ],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    eslintConfigPrettier,
  ],
  rules: {
    "no-unused-vars": "warn",
    "@typescript-eslint/no-unused-vars": "warn",
  },
});

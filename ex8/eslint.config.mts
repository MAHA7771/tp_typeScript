// eslint.config.mts
import { defineConfig } from "eslint/config";

export default defineConfig({
  root: true,
  parser: "@typescript-eslint/parser",      // allows ESLint to parse TS
  plugins: { "@typescript-eslint": Plugin },         // enable TS plugin
  extends: [
    "eslint:recommended",                   // ESLint recommended rules
    "plugin:@typescript-eslint/recommended",// TypeScript rules
    "plugin:prettier/recommended"           // Prettier integration
  ],
  env: {
    browser: true,
    node: true,
    es2021: true
  },
  overrides: [
    {
      files: ["**/*.ts", "**/*.mts", "**/*.cts"],
      parserOptions: {
        project: "./tsconfig.json"
      }
    }
  ]
});

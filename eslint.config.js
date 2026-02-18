import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  // Ignore files (replaces .eslintignore)
  {
    ignores: ["dist/**", "node_modules/**"]
  },

  // Base JS rules
  js.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,

  // Custom rules override
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off"
    }
  },

  // TypeScript project-aware settings
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json"
      }
    }
  }
];

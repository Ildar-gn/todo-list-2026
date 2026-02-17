// eslint.config.js
import js from "@eslint/js";
import prettier from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  // Рекомендованные правила + окружение браузера
  {
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...js.configs.recommended.globals,
        browser: true, // ← вот это важно!
        document: "readonly",
        window: "readonly",
      },
    },
  },

  // Отключает конфликтующие правила
  prettierConfig,

  {
    plugins: {
      prettier,
    },
    rules: {
      "prettier/prettier": "error",
      "no-unused-vars": "warn",
      "no-console": "off",
      semi: ["error", "always"],
    },
  },

  {
    ignores: ["node_modules/**", "dist/**"],
  },
];

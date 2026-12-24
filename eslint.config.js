import js from "@eslint/js";
import ts from "typescript-eslint";
export default [
  {
    ignores: [
      "build/**",
      ".react-router/**",
      "test-results/**",
      "playwright-report/**",
      "output/**",
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
];

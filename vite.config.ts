import { defineConfig } from "vite-plus";

// Vite+ only runs the checks here (`vp check`). Astro owns dev and build, and
// its Vite settings live in astro.config.mjs, not in this file.
export default defineConfig({
  fmt: {
    ignorePatterns: ["public/**"],
    printWidth: 100,
  },
  lint: {
    categories: {
      correctness: "error",
      suspicious: "error",
    },
    ignorePatterns: ["public/**", "dist"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    // Setting `plugins` replaces the defaults, so the default ones are listed too.
    plugins: ["eslint", "typescript", "unicorn", "oxc", "react", "jsx-a11y", "import", "promise"],
    rules: {
      eqeqeq: "error",
      // Global CSS is imported for its side effects.
      "import/no-unassigned-import": ["error", { allow: ["**/*.css"] }],
      "no-console": "warn",
      "no-var": "error",
      "prefer-const": "error",
      "react/exhaustive-deps": "error",
      // The automatic JSX runtime does not need React in scope.
      "react/react-in-jsx-scope": "off",
      "react/rules-of-hooks": "error",
      "typescript/consistent-type-imports": "error",
      "typescript/no-explicit-any": "error",
    },
  },
});

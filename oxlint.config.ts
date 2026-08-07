import { defineConfig } from "oxlint";
import astro from "ultracite/oxlint/astro";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";

export default defineConfig({
  extends: [core, react, astro],
  ignorePatterns: [...(core.ignorePatterns ?? []), "public/**", "dist"],
  options: {
    typeAware: true,
    typeCheck: true,
  },
  rules: {
    // Project overrides carried over from the previous .oxlintrc.json.
    "no-console": "warn",
    "no-ternary": "off",
  },
});

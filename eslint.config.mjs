import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const HEX_COLOR_RE = /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/;
const ARBITRARY_TEXT_PX_RE = /\btext-\[\d+(?:\.\d+)?px\]/;
const IGNORED_HASH_VALUE_RE = /^(?:https?:\/\/|\/)[A-Za-z0-9/_-]*#[A-Za-z0-9_-]+$/;

function hasDisallowedHex(rawText) {
  if (!rawText || IGNORED_HASH_VALUE_RE.test(rawText)) return false;
  const stripped = rawText
    .replace(/url\(#[^)]+\)/g, "")
    .replace(/\/[a-z0-9/_-]*#[a-zA-Z0-9_-]+/gi, "");
  return HEX_COLOR_RE.test(stripped);
}

function createStringTokenRule(predicate, message) {
  return {
    meta: { type: "problem", schema: [] },
    create(context) {
      return {
        Literal(node) {
          if (typeof node.value === "string" && predicate(node.value)) {
            context.report({ node, message });
          }
        },
        TemplateElement(node) {
          const raw = node.value?.raw ?? "";
          if (predicate(raw)) {
            context.report({ node, message });
          }
        },
      };
    },
  };
}

const growthicTokenPlugin = {
  rules: {
    "no-raw-hex": createStringTokenRule(
      hasDisallowedHex,
      "Use semantic design tokens (surface, ink, brand, hero-accent, etc.) instead of raw hex colors."
    ),
    "no-arbitrary-px-text": createStringTokenRule(
      (text) => ARBITRARY_TEXT_PX_RE.test(text),
      "Use semantic typography utility classes (.text-style-*) or Tailwind scale classes instead of arbitrary text-[...px]."
    ),
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/components/**/*.{ts,tsx}", "src/app/**/*.{ts,tsx}"],
    plugins: {
      growthic: growthicTokenPlugin,
    },
    rules: {
      "growthic/no-raw-hex": "error",
      "growthic/no-arbitrary-px-text": "error",
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "wordpress-setup/**",
  ]),
]);

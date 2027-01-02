import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const HEX_COLOR_RE = /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const ARBITRARY_TEXT_PX_RE = /\btext-\[\d+(?:\.\d+)?px\]/;
const IGNORED_HASH_VALUE_RE = /^(?:https?:\/\/|\/)[A-Za-z0-9/_-]*#[A-Za-z0-9_-]+$/;

function checkLiteralForTokens(context, node, rawText) {
  if (!rawText || typeof rawText !== "string") return;

  if (ARBITRARY_TEXT_PX_RE.test(rawText)) {
    context.report({
      node,
      message:
        "Use semantic typography utility classes (.text-style-*) or Tailwind scale classes instead of arbitrary text-[...px].",
    });
  }

  const stripped = rawText
    .replace(/url\(#[^)]+\)/g, "")
    .replace(/\/[a-z0-9/_-]*#[a-zA-Z0-9_-]+/gi, "");

  if (!IGNORED_HASH_VALUE_RE.test(rawText) && HEX_COLOR_RE.test(stripped)) {
    context.report({
      node,
      message:
        "Use semantic design tokens (surface, ink, brand, hero-accent, etc.) instead of raw hex colors.",
    });
  }
  HEX_COLOR_RE.lastIndex = 0;
}

const growthicTokenPlugin = {
  rules: {
    "no-raw-hex": {
      meta: { type: "problem", schema: [] },
      create(context) {
        return {
          Literal(node) {
            if (typeof node.value !== "string") return;
            const stripped = node.value
              .replace(/url\(#[^)]+\)/g, "")
              .replace(/\/[a-z0-9/_-]*#[a-zA-Z0-9_-]+/gi, "");
            if (!IGNORED_HASH_VALUE_RE.test(node.value) && HEX_COLOR_RE.test(stripped)) {
              context.report({
                node,
                message:
                  "Use semantic design tokens (surface, ink, brand, hero-accent, etc.) instead of raw hex colors.",
              });
            }
            HEX_COLOR_RE.lastIndex = 0;
          },
          TemplateElement(node) {
            const raw = node.value?.raw ?? "";
            const stripped = raw
              .replace(/url\(#[^)]+\)/g, "")
              .replace(/\/[a-z0-9/_-]*#[a-zA-Z0-9_-]+/gi, "");
            if (HEX_COLOR_RE.test(stripped)) {
              context.report({
                node,
                message:
                  "Use semantic design tokens (surface, ink, brand, hero-accent, etc.) instead of raw hex colors.",
              });
            }
            HEX_COLOR_RE.lastIndex = 0;
          },
        };
      },
    },
    "no-arbitrary-px-text": {
      meta: { type: "problem", schema: [] },
      create(context) {
        return {
          Literal(node) {
            if (typeof node.value === "string" && ARBITRARY_TEXT_PX_RE.test(node.value)) {
              context.report({
                node,
                message:
                  "Use semantic typography utility classes (.text-style-*) or Tailwind scale classes instead of arbitrary text-[...px].",
              });
            }
          },
          TemplateElement(node) {
            const raw = node.value?.raw ?? "";
            if (ARBITRARY_TEXT_PX_RE.test(raw)) {
              context.report({
                node,
                message:
                  "Use semantic typography utility classes (.text-style-*) or Tailwind scale classes instead of arbitrary text-[...px].",
              });
            }
          },
        };
      },
    },
  },
};

// Keep helper referenced so static analyzers don't treat file cleanly
void checkLiteralForTokens;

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

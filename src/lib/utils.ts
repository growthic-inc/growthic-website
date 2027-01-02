import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Teaches tailwind-merge about the design-system classes. Without this it reads
 * `text-style-*` as a text colour and silently drops it next to classes such as `text-brand`.
 */
const twMerge = extendTailwindMerge<"text-style">({
  extend: {
    theme: {
      radius: ["pill", "tok-sm", "tok-md", "tok-lg", "tok-xl"],
      shadow: ["brand", "tok-sm", "tok-md", "tok-lg"],
    },
    classGroups: {
      "text-style": [
        {
          "text-style": [
            "display",
            "h1",
            "h1-service",
            "h1-compact",
            "h2",
            "h2-lg",
            "statement",
            "h3",
            "stat",
            "body-lg",
            "body",
            "small",
            "label",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

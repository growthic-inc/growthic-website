import plugin from "tailwindcss/plugin";

/** Colour token as RGB channels, so opacity modifiers such as `bg-brand/20` work. */
const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-inria-serif)", "Georgia", "serif"],
        geist: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        inria: ["var(--font-inria-serif)", "Georgia", "serif"],
        sora: ["var(--font-sora-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: token("brand"),
          hover: token("brand-hover"),
          tint: "rgb(var(--color-brand) / 0.1)",
          accent: token("brand-accent"),
          soft: token("brand-soft"),
          dark: "#040409",
          card: "#0d0e15",
          navy: "#0b0c2b",
          legacy: "#091535",
          royal: "#1a3892",
          blue: token("brand"),
          lime: "#bae64b",
        },
        ink: {
          DEFAULT: token("ink"),
          secondary: token("ink-secondary"),
          muted: token("ink-muted"),
          subtle: token("ink-subtle"),
        },
        surface: {
          DEFAULT: token("surface"),
          subtle: token("surface-subtle"),
          card: token("surface-card"),
          tint: token("surface-tint"),
          sky: token("surface-sky"),
        },
        success: token("success"),
        danger: token("error"),
        border: "rgb(var(--color-ink) / 0.08)",
      },
      borderRadius: {
        // Prefixed so Tailwind's own rounded-sm/md/lg/xl keep their default sizes.
        "tok-sm": "var(--radius-sm)",
        "tok-md": "var(--radius-md)",
        "tok-lg": "var(--radius-lg)",
        "tok-xl": "var(--radius-xl)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        "tok-sm": "var(--shadow-sm)",
        "tok-md": "var(--shadow-md)",
        "tok-lg": "var(--shadow-lg)",
        brand: "var(--shadow-brand)",
      },
      transitionTimingFunction: {
        standard: "var(--ease-standard)",
        smooth: "var(--ease-smooth)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
        slow: "var(--duration-slow)",
        hero: "var(--duration-hero)",
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      // Enough height for full-screen hero compositions. Combine with a width, e.g. `xl:tall:block`.
      addVariant("tall", "@media (min-height: 760px)");
    }),
  ],
};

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
          DEFAULT: "var(--color-brand)",
          hover: "var(--color-brand-hover)",
          tint: "var(--color-brand-tint)",
          accent: "var(--color-brand-accent)",
          dark: "#040409",
          card: "#0d0e15",
          navy: "#0b0c2b",
          blue: "var(--color-brand)",
          lime: "#bae64b",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          muted: "var(--color-ink-muted)",
        },
        surface: {
          DEFAULT: "var(--color-surface)",
          subtle: "var(--color-surface-subtle)",
        },
        success: "var(--color-success)",
        danger: "var(--color-error)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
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
  plugins: [],
};

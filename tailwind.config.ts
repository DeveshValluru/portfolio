import type { Config } from "tailwindcss";

/**
 * Design tokens. See DESIGN.md for the rationale and usage rules.
 * Colors are CSS variables (space-separated RGB) defined in app/globals.css,
 * so Tailwind's opacity modifiers (`bg-ink/5`) keep working.
 *
 * lib/ holds content data only (no class names), so it is not scanned.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
        sign: ["var(--font-sign)", "cursive"],
        pixel: ["var(--font-pixel)", "monospace"]
      },
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        subtle: token("subtle"),
        line: {
          DEFAULT: token("line"),
          strong: token("line-strong")
        },
        ink: {
          DEFAULT: token("ink"),
          2: token("ink-2"),
          3: token("ink-3"),
          4: token("ink-4")
        },
        signal: {
          DEFAULT: token("signal"),
          strong: token("signal-strong"),
          mark: token("signal-mark"),
          wash: token("signal-wash")
        }
      },
      fontSize: {
        // [size, { lineHeight, letterSpacing }]
        display: ["clamp(3.25rem, 8.5vw, 7rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        h2: ["clamp(2rem, 1.2rem + 2.6vw, 3.25rem)", { lineHeight: "1.04", letterSpacing: "-0.028em" }],
        h3: ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        lead: ["1.25rem", { lineHeight: "1.5", letterSpacing: "-0.01em" }],
        body: ["1rem", { lineHeight: "1.65" }],
        "body-lg": ["1.0625rem", { lineHeight: "1.7" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
        "mono-sm": ["0.8125rem", { lineHeight: "1.45" }],
        "mono-xs": ["0.75rem", { lineHeight: "1.4" }]
      },
      maxWidth: {
        page: "72rem",
        prose: "68ch"
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "12px",
        lg: "18px",
        xl: "24px"
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)"
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;

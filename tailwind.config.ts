import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        ink2: "var(--ink2)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        line: "var(--line)",
        chip: "var(--chip)",
        glass: "var(--glass)",
        btn: "var(--btn)",
        "btn-ink": "var(--btn-ink)",
        "sun-bg": "var(--sun-bg)",
        "sky-bg": "var(--sky-bg)",
        green: "var(--green)",
        gold: "var(--gold)",
        blue: "var(--blue)",
        coral: "var(--coral)",
        "coral-solid": "#C4553C",
        "green-solid": "#3B7D4F",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.035em",
        tighter: "-0.03em",
      },
      boxShadow: {
        float: "var(--shadow)",
        coral: "0 8px 24px rgba(196, 85, 60, 0.28)",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

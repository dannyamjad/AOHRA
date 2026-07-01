import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#061A16",
          900: "#003C2F",
          800: "#07513F",
          700: "#006B49"
        },
        emerald: {
          brand: "#008D55",
          success: "#00A86B"
        },
        mint: "#DFF5EA",
        gold: "#D6A84F",
        ivory: "#F7F8F4",
        ink: "#10231E",
        muted: "#789088",
        danger: "#E5483E"
      },
      borderRadius: {
        app: "20px",
        "app-lg": "24px",
        "app-xl": "28px",
        control: "16px"
      },
      boxShadow: {
        glow: "0 0 70px rgba(0, 141, 85, 0.32)",
        phone: "0 40px 90px rgba(0, 0, 0, 0.55)",
        soft: "0 20px 50px rgba(0, 60, 47, 0.16)",
        panel: "0 14px 34px rgba(16, 35, 30, 0.08)",
        control: "0 12px 24px rgba(0, 60, 47, 0.16)"
      },
      fontSize: {
        "app-xs": ["11px", { lineHeight: "1.35" }],
        "app-sm": ["13px", { lineHeight: "1.45" }],
        "app-base": ["15px", { lineHeight: "1.35" }],
        "app-lg": ["18px", { lineHeight: "1.2" }]
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "SF Pro Display",
          "Segoe UI",
          "sans-serif"
        ]
      },
      backgroundImage: {
        "radial-green":
          "radial-gradient(circle at 50% 0%, rgba(0, 141, 85, 0.34), transparent 42%), linear-gradient(135deg, #020605 0%, #061A16 44%, #001B15 100%)"
      }
    }
  },
  plugins: []
};

export default config;

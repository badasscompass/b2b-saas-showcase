import colors from "tailwindcss/colors";
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx,css}",
  ],
  safelist: [
    "section-padding",
    "container-padding",
    "gradient-text",
    "animate-fade-up",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
    	screens: {
    		// Laptops with little height, so the hero buttons stay above the cookie bar.
    		short: { raw: '(min-width: 1024px) and (max-height: 790px)' },
    	},
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        editorial: ['Newsreader', 'Georgia', 'serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Neutral greys: Tailwind's default gray has a blue tint.
        gray: colors.neutral,
        // Brand palette. "action" is the readable red for buttons, links and small text:
        // white on it, and it on white, both pass WCAG AA (brand red #EA3E3A does not at text sizes).
        brand: {
          red: "#EA3E3A",
          orange: "#F4A42C",
          yellow: "#FCC00C",
          action: "#D02E2A",
          "action-hover": "#B32521",
        },
        primary: {
          DEFAULT: "#FF7A00",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#FFB800",
          foreground: "#1A1A1A",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
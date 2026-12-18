import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { 50: "#fffbf3", 100: "#fdf4e3", 200: "#f8e7c7" },
        leaf: {
          50: "#f1f7ee", 100: "#e0eed9", 200: "#c3dfb6", 300: "#9cc98a", 400: "#6fae5c",
          500: "#4a8f3e", 600: "#2f6b3a", 700: "#245530", 800: "#1c4426", 900: "#12301a", 950: "#0a1f10",
        },
        turmeric: { 50: "#fffaeb", 100: "#fbefc4", 200: "#f7dc85", 300: "#f2c443", 400: "#e8a91c", 500: "#cf8f0d", 600: "#b5820a" },
        zobo: { 50: "#fdf2f5", 100: "#fadde4", 200: "#f5b9c9", 400: "#e0567f", 500: "#c73563", 600: "#a8264c", 700: "#8a1d3e" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.92)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--r,0deg))" },
          "50%": { transform: "translateY(-14px) rotate(calc(var(--r,0deg) + 6deg))" },
        },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        shimmer: { from: { backgroundPosition: "0% 50%" }, to: { backgroundPosition: "200% 50%" } },
        "slide-in": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        pop: { "0%": { transform: "scale(1)" }, "40%": { transform: "scale(1.35)" }, "100%": { transform: "scale(1)" } },
        kenburns: {
          "0%": { transform: "scale(1.05) translate(0,0)" },
          "50%": { transform: "scale(1.18) translate(-3%,-2%)" },
          "100%": { transform: "scale(1.05) translate(0,0)" },
        },
        "slide-up": { from: { opacity: "0", transform: "translateY(24px) scale(.96)" }, to: { opacity: "1", transform: "translateY(0) scale(1)" } },
        "bounce-dot": { "0%, 80%, 100%": { transform: "translateY(0)", opacity: ".4" }, "40%": { transform: "translateY(-5px)", opacity: "1" } },
        "ring-pulse": { "0%": { transform: "scale(1)", opacity: ".6" }, "100%": { transform: "scale(1.7)", opacity: "0" } },
        "drift-card": {
          "0%, 100%": { transform: "translateY(0) rotate(var(--r,0deg))" },
          "50%": { transform: "translateY(-18px) rotate(calc(var(--r,0deg) * -1))" },
        },
      },
      animation: {
        blob: "blob 14s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(.2,.7,.2,1) both",
        shimmer: "shimmer 6s linear infinite",
        "slide-in": "slide-in 0.35s cubic-bezier(.2,.7,.2,1)",
        pop: "pop 0.4s ease-out",
        kenburns: "kenburns 22s ease-in-out infinite",
        "slide-up": "slide-up 0.4s cubic-bezier(.2,.7,.2,1) both",
        "bounce-dot": "bounce-dot 1.2s ease-in-out infinite",
        "ring-pulse": "ring-pulse 2s ease-out infinite",
        "drift-card": "drift-card 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

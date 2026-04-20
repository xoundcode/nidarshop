/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      colors: {
        bg: {
          primary:   "#080C14",
          secondary: "#060A12",
          card:      "rgba(255,255,255,0.03)",
        },
        brand: {
          blue:   "#3B82F6",
          violet: "#8B5CF6",
          cyan:   "#06B6D4",
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
        "gradient-dark":  "linear-gradient(180deg, #080C14 0%, #060A12 100%)",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float":      "float 6s ease-in-out infinite",
        "glow":       "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        glow: {
          from: { boxShadow: "0 0 20px rgba(59,130,246,0.3)" },
          to:   { boxShadow: "0 0 40px rgba(139,92,246,0.5)" },
        },
      },
      boxShadow: {
        "glow-blue":   "0 0 30px rgba(59,130,246,0.25)",
        "glow-violet": "0 0 30px rgba(139,92,246,0.25)",
        "card":        "0 4px 24px rgba(0,0,0,0.4)",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#e60023",
        "primary-pressed": "#cc001f",
        ink: "#000000",
        "ink-soft": "#211922",
        body: "#33332e",
        charcoal: "#262622",
        mute: "#62625b",
        ash: "#91918c",
        stone: "#c8c8c1",
        hairline: "#dadad3",
        canvas: "#ffffff",
        "surface-soft": "#fbfbf9",
        "surface-card": "#f6f6f3",
        "surface-dark": "#262622",
        "ocean-blue": "#1976d2",
        "ocean-light": "#64b5f6",
        "ocean-deep": "#0d47a1",
        "ocean-teal": "#006064",
      },
      borderRadius: {
        sm: "8px",
        md: "16px",
        lg: "32px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        display: "-0.075em",
        tight: "-0.05em",
      },
    },
  },
  plugins: [],
};

export default config;

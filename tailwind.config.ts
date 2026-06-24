import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F6FB",
        surface: "#FFFFFF",
        primary: "#6D5DF6",
        purpleDark: "#241B5D",
        purpleSoft: "#EFEAFF",
        ink: "#171421",
        muted: "#7B7890",
        line: "#ECEAF4",
        success: "#23A36D",
        warning: "#F59E0B",
        danger: "#EF4444"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(36, 27, 93, 0.08)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

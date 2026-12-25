import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0088CC",
        accent: "#FF7700",
        yellow: "#FFCC00",
        muted: "#4A6572",
        ink: "#0D2137",
        link: "#0076B3",
        soft: "#EBF6FD",
        line: "#D3E3EC",
        note: "#FFF6D6",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
        logo: ["var(--font-comfortaa)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

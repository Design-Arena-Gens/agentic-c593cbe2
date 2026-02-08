import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dune: "#2F2622",
        dusk: "#4C3D2E",
        glow: "#F5E6C6",
        teal: "#1E5F74",
        jade: "#4CB5AE"
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        "starfield":
          "radial-gradient(circle at 20% 20%, rgba(76, 181, 174, 0.25), transparent 45%), radial-gradient(circle at 80% 30%, rgba(30, 95, 116, 0.2), transparent 50%), radial-gradient(circle at 50% 80%, rgba(245, 230, 198, 0.15), transparent 50%)"
      }
    }
  },
  plugins: []
};

export default config;

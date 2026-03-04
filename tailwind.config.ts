import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f7f8fa",
        ink: "#111827",
        sand: "#eef1f5",
        steel: "#1f4f73",
        amber: "#c99a3b"
      },
      boxShadow: {
        premium: "0 16px 40px -24px rgba(15, 23, 42, 0.45)",
        soft: "0 10px 30px -20px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at 15% 15%, rgba(201, 154, 59, 0.17), transparent 42%), radial-gradient(circle at 80% 5%, rgba(31, 79, 115, 0.17), transparent 44%)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};

export default config;

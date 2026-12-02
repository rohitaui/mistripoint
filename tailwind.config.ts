import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#173B57", orange: "#F29B38", paper: "#F8F7F3" }, fontFamily: { sans: ["Arial", "sans-serif"] } } },
  plugins: []
};
export default config;
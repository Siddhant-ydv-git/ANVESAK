import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    // Palette sampled from siddhantyadav.vercel.app: coral to teal gradient, sage, warm cream, slate.
    colors: {
      flame: "#F5614F", hot: "#DD4B39", ember: "#C2402F", paper: "#FCF8F5", cream: "#E9EEE7", sage: "#DDE3DB", line: "#D3DDD6",
      ink: "#1E293B", stone: "#64748B",
      water: "#0E9F8E", abyss: "#0F766E", mist: "#D9ECE7", ripple: "#8FDCD1",
    },
    fontFamily: { display: ["Fredoka", "Nunito", "system-ui", "sans-serif"], sans: ["Nunito", "system-ui", "sans-serif"] },
    boxShadow: { soft: "0 10px 34px rgba(30,41,59,.09)" },
  } },
  plugins: [],
} satisfies Config;

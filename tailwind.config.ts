import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#1E396C",
        brandred: "#DD2227",
        gold: "#C9A84C",
        cream: "#FAF8F5",
        ink: "#1A1F2E",
        muted: "#5C6478",
        background: "#ffffff",
        foreground: "#1A1F2E",
        "muted-foreground": "#5C6478",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Tahoma", "sans-serif"],
        rakkas: [
          "var(--font-rakkas)",
          "var(--font-serif)",
          "Georgia",
          "serif",
        ],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
} satisfies Config;

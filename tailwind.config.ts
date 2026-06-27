import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Soft pastel, near-white page background with a faint lavender tint
        canvas: "#f7f5fb",
        // Cool near-black for body text
        ink: "#2b2533",
        // Brand colour #8272a3 (muted violet) + supporting shades
        accent: {
          DEFAULT: "#8272a3",
          dark: "#5f4a78", // darker shade for text links (AA contrast on white)
          soft: "#efeaf6", // light lavender for highlights / hover surfaces
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(43, 37, 58, 0.05), 0 6px 20px rgba(76, 63, 107, 0.06)",
      },
    },
  },
  plugins: [],
} satisfies Config;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#DB2777", // Pink 600
        "on-primary": "#FFFFFF",
        "primary-container": "#FCE7F3", // Pink 100
        "on-primary-container": "#9D174D", // Pink 800

        secondary: "#EC4899", // Pink 500
        "on-secondary": "#FFFFFF",
        "secondary-container": "#FBCFE8", // Pink 200
        "on-secondary-container": "#A91F6C", // Pink 700 (adjusted for contrast)

        tertiary: "#F472B6", // Pink 400
        "on-tertiary": "#FFFFFF", // Potentially needs a darker color for contrast
        "tertiary-container": "#F9A8D4", // Pink 300
        "on-tertiary-container": "#B32A71", // Pink 600 (adjusted for contrast)

        error: "#DC2626", // Keeping existing error colors
        "on-error": "#FFFFFF",
        "error-container": "#FEE2E2",
        "on-error-container": "#991B1B",

        background: {
          DEFAULT: "#FFF1F2", // Example: Rose 50 for a very light pink background
        },
        "on-background": {
          DEFAULT: "#500724", // Example: Pink 950 for dark text on light pink background
        },
        surface: "#FDF2F8", // Example: Pink 50 for component backgrounds
        "on-surface": "#500724", // Example: Pink 950 for text on component backgrounds
        "surface-variant": "#FBCFE8", // Example: Pink 200 for varied surfaces
        "on-surface-variant": "#9D174D", // Example: Pink 800 for text on varied surfaces

        outline: "#F472B6", // Example: Pink 400 for outlines
        "outline-variant": "#EC4899", // Example: Pink 500 for decorative outlines

        shadow: "#000000", // Standard shadow color
        scrim: "#000000", // Standard scrim color

        "inverse-surface": "#500724", // Example: Pink 950 for dark mode surface
        "on-inverse-surface": "#FDF2F8", // Example: Pink 50 for text on dark mode surface
        "inverse-primary": "#F9A8D4", // Example: Pink 300 for primary actions on dark surfaces

        "surface-dim": "#FBCFE8", // Example: Pink 200
        "surface-bright": "#FEF6F9", // Example: A very bright, almost white pink
        "surface-container-lowest": "#FFFFFF", // Can remain white or be the lightest pink
        "surface-container-low": "#FDF2F8", // Example: Pink 50
        "surface-container": "#FCE7F3", // Example: Pink 100
        "surface-container-high": "#FBCFE8", // Example: Pink 200
        "surface-container-highest": "#F9A8D4", // Example: Pink 300
      },
      borderRadius: {
        // Material Design 3 Shape Tokens (Mapping to Tailwind)
        none: "0px",
        xs: "0.25rem", // rounded-sm
        sm: "0.5rem", // rounded-lg
        md: "0.75rem", // rounded-xl approx
        lg: "1rem", // rounded-2xl approx
        xl: "1.75rem", // rounded-3xl approx
        full: "9999px", // rounded-full
      },
      fontFamily: {
        sans: [
          "Nunito",
          ...require("tailwindcss/defaultTheme").fontFamily.sans,
        ],
      },
    },
  },
  plugins: [],
};

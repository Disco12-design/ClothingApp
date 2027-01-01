/** @type {import('tailwindcss').Config} */
module.exports = {
  // Keep NativeWind from treating the device's appearance setting as a
  // manually controlled color scheme when the generated stylesheet loads.
  darkMode: "class",
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}", 
     "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors:{
        primary: "#111111",
        secondary: '#6B6B6B',
        muted: '#9A9A9A',
        background: "#FFFFFF",
        surface: '#F5F5F5',
        accent: '#FF4C3B',
        error: '#E5372A',
        border: '#E8E8E8'
      }
    },
  },
  plugins: [],
}

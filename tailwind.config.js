/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      /* Muted workwear: concrete + blacktop, dulled accents. Keys unchanged
         so every existing utility class re-skins in place. Loud accents are
         reserved for small elements — big fills use cement/steel/concrete. */
      colors: {
        cream: "#DEDCD5",   // raw concrete — page ground
        paper: "#EDEBE4",   // cold off-white — panel fill
        ink: "#0C0C0C",     // blacktop
        coral: "#E5561F",   // toned hazard orange — primary accent
        rust: "#A83B12",    // burnt oxide — emphasis text (4.6:1 on concrete)
        mustard: "#C4922C", // amber ochre (was acid yellow)
        sky: "#8D9AA5",     // concrete steel
        bubble: "#C7C1B2",  // cement neutral
        mint: "#7A8752",    // olive drab (was army lime)
        navy: "#17191A",    // blacktop panel
        steel: "#2A2D2F",   // gunmetal
      },
      fontFamily: {
        display: ['"Archivo"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        brutal: "5px 5px 0 0 #0C0C0C",
        "brutal-sm": "3px 3px 0 0 #0C0C0C",
        "brutal-lg": "8px 8px 0 0 #0C0C0C",
        "brutal-xl": "12px 12px 0 0 #0C0C0C",
        "brutal-coral": "5px 5px 0 0 #E5561F",
        "brutal-mustard": "5px 5px 0 0 #C4922C",
        "brutal-sky": "5px 5px 0 0 #8D9AA5",
        "brutal-mint": "5px 5px 0 0 #7A8752",
        "brutal-bubble": "5px 5px 0 0 #C7C1B2",
        "brutal-rust": "5px 5px 0 0 #A83B12",
        "brutal-cream": "5px 5px 0 0 #DEDCD5",
        /** Double-drop: ink layer behind an accent layer, for hero surfaces. */
        stacked: "5px 5px 0 0 #E5561F, 10px 10px 0 0 #0C0C0C",
        "stacked-mustard": "5px 5px 0 0 #C4922C, 10px 10px 0 0 #0C0C0C",
        "stacked-sky": "5px 5px 0 0 #8D9AA5, 10px 10px 0 0 #0C0C0C",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        /** Slow idle drift for decorative doodles. */
        drift: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(4px, -6px) rotate(4deg)" },
          "66%": { transform: "translate(-3px, 4px) rotate(-3deg)" },
        },
        swing: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "dash-march": {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-24" },
        },
      },
      animation: {
        blink: "blink 1.1s step-end infinite",
        marquee: "marquee 22s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        "marquee-rev": "marquee-rev 30s linear infinite",
        "scan-line": "scan-line 3.5s linear infinite",
        float: "float 5s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
        "drift-slow": "drift 14s ease-in-out infinite",
        swing: "swing 4s ease-in-out infinite",
        "dash-march": "dash-march 1s linear infinite",
      },
    },
  },
  plugins: [],
};

const THEME_STORAGE_KEY = "frets_selected_theme";

const BASE_THEME_VARS = {
    "--bg-body": "#05051a",
    "--bg-header": "#080821",
    "--bg-surface": "#0e0d2c",
    "--card-bg-muted": "var(--bg-surface)",
    "--bg-fretboard": "#050537",
    "--bg-open-fret": "#0a087c",
    "--bg-nut": "#2a1a94",
    "--bg-start-btn": "#0c004e",
    "--bg-hover-surface": "#161447",
    "--bg-popup": "#201a5e",
    "--bg-popup-backdrop": "#5a56ac48",
    "--bg-contact-row": "#564cbd7c",

    "--border-header": "#322b80",
    "--accent": "rgb(77, 60, 187)",
    "--accent-hover": "#665ff3",
    "--border-popup": "#fdfdfd",
    "--border-close-btn": "rgb(247, 247, 247)",
    "--line-subtle": "rgba(125, 105, 255, 0.25)",
    "--scrollbar-thumb": "rgb(42, 26, 148)",

    "--logo-color": "rgb(68, 66, 233)",
    "--text-brand": "#6361F2",
    "--text-primary": "#E9E8FF",
    "--text-white": "#ffffff",
    "--text-muted": "#bbbad3",
    "--text-subtle": "#77759e",
    "--text-subtle-hover": "#a7a3ff",
    "--quote-author": "#9186ff",
    "--fretlabel-color": "rgba(233, 232, 255, 0.55)",
    "--mode-title-color": "#E9E8FF",
    "--highscore-color": "#E9E8FF",

    "--string-color": "slateblue",
    "--fret-wire-color": "slateblue",
    "--dotcolor": "#efeff1",
    "--hover-ring": "rgba(180, 175, 255, 0.85)",
    "--selected-fill": "rgb(200, 208, 252)",
    "--selected-text": "#0e1038",
    "--wrong-fill": "rgb(11, 1, 99)",
    "--wrong-text": "#ffffff",
    "--particle-color": "#ffffff",

    "--shadow-header": "0 4px 15px rgba(72, 70, 197, 0.18)",
    "--shadow-logo": "0 0 15px rgba(72, 70, 197, 0.75)",
    "--shadow-h2": "0 0 15px rgba(244, 243, 255, 0.75)",
    "--shadow-h3": "0 4px 15px rgba(255, 255, 255, 0.815)",
    "--shadow-surface": "0 1px 12px #eae6ff42",
    "--shadow-fretboard": "0 0 15px rgba(72, 70, 197, 0.45)",
    "--quote-glow-1": "rgba(139, 124, 255, 0.5)",
    "--quote-glow-2": "rgba(139, 124, 255, 0.25)"
};

const SITE_THEMES = [
    {
        id: "blueish-purple",
        name: "blueish purple",
        swatch: "#4846c5",
        disc: {
            pattern: "radial",
            color1: "#181748",
            color2: "#07071f",
            grooveGap: 4,
            grooveContrast: 55,
            sheenStyle: "soft",
            sheenIntensity: 45,
            sheenAngle: 35,
            labelBg: "radial-gradient(circle closest-side, #4846c5 72%, #191754 74%, #191754 94%, #4846c5 96%)",
            labelColor: "#eef2ff"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--selected-fill": "rgb(200, 208, 252)",
            "--selected-text": "#0e1038"
        }
    },
    {
        id: "dreaming-in-neon",
        name: "dreaming in neon",
        swatch: "#e6a9e3",
        disc: {
            pattern: "radial",
            color1: "#231a46",
            color2: "#090d20",
            grooveGap: 3.5,
            grooveContrast: 45,
            sheenStyle: "soft",
            sheenIntensity: 55,
            sheenAngle: 45,
            labelBg: "radial-gradient(circle closest-side, #9b83d8 0%, #3b2a66 100%)",
            labelColor: "#fff8ff"
        },
        vars: {
            "--bg-body": "#161133",
            "--bg-header": "rgba(22, 17, 51, 0.36)",
            "--bg-surface": "rgba(44, 31, 88, 0.28)",
            "--bg-fretboard": "#0c1229",
            "--bg-open-fret": "#302653",
            "--bg-nut": "#554078",
            "--bg-start-btn": "#49356c",
            "--bg-hover-surface": "rgba(74, 52, 138, 0.48)",
            "--bg-popup": "rgba(33, 24, 68, 0.65)",
            "--bg-popup-backdrop": "rgba(7, 6, 20, 0.58)",
            "--bg-contact-row": "rgba(155, 131, 216, 0.14)",
            "--border-header": "rgba(230, 169, 227, 0.4)",
            "--accent": "#9b83d8",
            "--accent-hover": "#e6a9e3",
            "--border-popup": "#a995cf",
            "--border-close-btn": "#e6a9e3",
            "--line-subtle": "rgba(198, 166, 233, 0.22)",
            "--scrollbar-thumb": "#554078",
            "--logo-color": "#e6a9e3",
            "--text-brand": "#e6a9e3",
            "--text-primary": "#eee9fa",
            "--text-white": "#ffffff",
            "--text-muted": "#b9b3d5",
            "--text-subtle": "#8986ad",
            "--text-subtle-hover": "#7dc5dc",
            "--quote-author": "#7dc5dc",
            "--fretlabel-color": "rgba(238, 233, 250, 0.62)",
            "--mode-title-color": "#eee9fa",
            "--highscore-color": "#eee9fa",
            "--string-color": "#c5b4e9",
            "--fret-wire-color": "#716394",
            "--dotcolor": "#eee9fa",
            "--hover-ring": "rgba(230, 169, 227, 0.85)",
            "--selected-fill": "#e6a9e3",
            "--selected-text": "#261136",
            "--wrong-fill": "#302653",
            "--wrong-text": "#ffffff",
            "--particle-color": "#f1b6c8",
            "--shadow-header": "0 4px 20px rgba(155, 131, 216, 0.16)",
            "--shadow-logo": "0 0 18px rgba(230, 169, 227, 0.55)",
            "--shadow-h2": "0 0 16px rgba(230, 169, 227, 0.3)",
            "--shadow-h3": "0 4px 18px rgba(125, 197, 220, 0.25)",
            "--shadow-surface": "0 2px 14px rgba(155, 131, 216, 0.16)",
            "--shadow-fretboard": "0 0 20px rgba(155, 131, 216, 0.2)",
            "--quote-glow-1": "rgba(230, 169, 227, 0.35)",
            "--quote-glow-2": "rgba(125, 197, 220, 0.2)"
        }
    },
    {
        id: "psychedelic",
        name: "psychedelic",
        swatch: "#ff4fa3",
        disc: {
            pattern: "pinwheel",
            color1: "#ff4fa3",
            color2: "#291233",
            grooveGap: 4,
            grooveContrast: 42,
            sheenStyle: "holo",
            sheenIntensity: 55,
            sheenAngle: 25,
            labelBg: "radial-gradient(circle closest-side, #ffe18a 72%, #e34c9b 74%, #e34c9b 94%, #ffe18a 96%)",
            labelColor: "#1a0b24"
        },
        vars: {
            "--bg-body": "#2b0d3d",
            "--bg-header": "rgba(43, 13, 61, 0.68)",
            "--bg-surface": "rgba(74, 21, 102, 0.58)",
            "--bg-fretboard": "#14081c",
            "--bg-open-fret": "#8b286e",
            "--bg-nut": "#ff5eb0",
            "--bg-start-btn": "#6b245f",
            "--bg-hover-surface": "rgba(102, 31, 138, 0.75)",
            "--bg-popup": "rgba(62, 18, 86, 0.85)",
            "--bg-popup-backdrop": "#4b145c88",
            "--bg-contact-row": "rgba(227, 76, 155, 0.25)",
            "--border-header": "#ff5eb0",
            "--accent": "#e34c9b",
            "--accent-hover": "#ff9b43",
            "--border-popup": "#ffe18a",
            "--border-close-btn": "#ff9b43",
            "--line-subtle": "rgba(255, 155, 67, 0.3)",
            "--scrollbar-thumb": "#e34c9b",
            "--logo-color": "#ff70b5",
            "--text-brand": "#ff9b43",
            "--text-primary": "#fff0d6",
            "--text-white": "#ffffff",
            "--text-muted": "#e9c5e8",
            "--text-subtle": "#c18abf",
            "--text-subtle-hover": "#75e6d1",
            "--quote-author": "#ffbd59",
            "--fretlabel-color": "rgba(255, 240, 214, 0.66)",
            "--mode-title-color": "#fff0d6",
            "--highscore-color": "#fff0d6",
            "--string-color": "#75e6d1",
            "--fret-wire-color": "#ff9b43",
            "--dotcolor": "#ffe18a",
            "--hover-ring": "rgba(255, 112, 181, 0.9)",
            "--selected-fill": "#75e6d1",
            "--selected-text": "#082421",
            "--wrong-fill": "#5c174b",
            "--wrong-text": "#ffffff",
            "--particle-color": "#ffe18a",
            "--shadow-header": "0 4px 18px rgba(227, 76, 155, 0.28)",
            "--shadow-logo": "0 0 17px rgba(255, 112, 181, 0.8)",
            "--shadow-h2": "0 0 15px rgba(255, 225, 138, 0.7)",
            "--shadow-h3": "0 4px 16px rgba(255, 155, 67, 0.6)",
            "--shadow-surface": "0 1px 14px rgba(227, 76, 155, 0.3)",
            "--shadow-fretboard": "0 0 18px rgba(117, 230, 209, 0.3)",
            "--quote-glow-1": "rgba(255, 112, 181, 0.5)",
            "--quote-glow-2": "rgba(117, 230, 209, 0.25)"
        }
    },
    {
        id: "master-of-strings",
        name: "master of strings",
        swatch: "#e02424",
        disc: {
            pattern: "solid",
            color1: "#141416",
            color2: "#541719",
            grooveGap: 3.5,
            grooveContrast: 65,
            sheenStyle: "classic",
            sheenIntensity: 45,
            sheenAngle: 40,
            labelBg: "radial-gradient(circle closest-side, #a51f27 74%, #141416 76%, #141416 94%, #a51f27 96%)",
            labelColor: "#f5f5f5"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#070707",
            "--bg-header": "#100809",
            "--bg-surface": "#190c0e",
            "--bg-fretboard": "#050505",
            "--bg-open-fret": "#541719",
            "--bg-nut": "#c9242f",
            "--bg-start-btn": "#491115",
            "--bg-hover-surface": "#261215",
            "--bg-popup": "#170b0d",
            "--bg-popup-backdrop": "#000000cc",
            "--bg-contact-row": "#3b1114",
            "--border-header": "#8f1d24",
            "--accent": "#c9242f",
            "--accent-hover": "#ff4d4d",
            "--border-popup": "#dedede",
            "--border-close-btn": "#eeeeee",
            "--line-subtle": "rgba(210, 50, 50, 0.22)",
            "--scrollbar-thumb": "#8b2020",
            "--logo-color": "#e04444",
            "--text-brand": "#ff4d4d",
            "--text-primary": "#eeeeee",
            "--text-muted": "#bbbbbb",
            "--text-subtle": "#888888",
            "--text-subtle-hover": "#ffffff",
            "--quote-author": "#d65b5b",
            "--fretlabel-color": "rgba(238, 238, 238, 0.6)",
            "--mode-title-color": "#eeeeee",
            "--highscore-color": "#eeeeee",
            "--string-color": "#c8c8c8",
            "--fret-wire-color": "#a51f27",
            "--dotcolor": "#eeeeee",
            "--hover-ring": "rgba(230, 70, 70, 0.9)",
            "--selected-fill": "#eeeeee",
            "--selected-text": "#2b090c",
            "--wrong-fill": "#450d0d",
            "--wrong-text": "#ffffff",
            "--particle-color": "#dddddd",
            "--shadow-header": "0 4px 15px rgba(150, 20, 20, 0.2)",
            "--shadow-logo": "0 0 15px rgba(220, 50, 50, 0.6)",
            "--shadow-h2": "0 0 15px rgba(255, 255, 255, 0.25)",
            "--shadow-h3": "0 4px 15px rgba(220, 50, 50, 0.35)",
            "--shadow-surface": "0 1px 12px rgba(180, 30, 30, 0.18)",
            "--shadow-fretboard": "0 0 15px rgba(180, 30, 30, 0.3)",
            "--quote-glow-1": "rgba(210, 50, 50, 0.35)",
            "--quote-glow-2": "rgba(255, 255, 255, 0.1)"
        }
    },
    {
        id: "hoodoo-and-fuzz",
        name: "hoodoo & fuzz",
        swatch: "#e11d48",
        disc: {
            pattern: "radial",
            color1: "#881337",
            color2: "#180420",
            grooveGap: 4,
            grooveContrast: 50,
            sheenStyle: "classic",
            sheenIntensity: 55,
            sheenAngle: 60,
            labelBg: "radial-gradient(circle closest-side, #c026d3 72%, #fde047 74%, #fde047 94%, #c026d3 96%)",
            labelColor: "#fff1f2"
        },
        vars: {
            "--bg-body": "#2b0724",
            "--bg-header": "rgba(43, 7, 36, 0.42)",
            "--bg-surface": "rgba(82, 14, 68, 0.32)",
            "--bg-fretboard": "#17041c",
            "--bg-open-fret": "#881337",
            "--bg-nut": "#f43f5e",
            "--bg-start-btn": "#6d0e2f",
            "--bg-hover-surface": "rgba(118, 22, 96, 0.52)",
            "--bg-popup": "rgba(64, 11, 52, 0.72)",
            "--bg-popup-backdrop": "#24042e88",
            "--bg-contact-row": "rgba(225, 29, 72, 0.18)",
            "--border-header": "rgba(225, 29, 72, 0.55)",
            "--accent": "#c026d3",
            "--accent-hover": "#fb7185",
            "--border-popup": "#fda4af",
            "--border-close-btn": "#fb7185",
            "--line-subtle": "rgba(251, 113, 133, 0.32)",
            "--scrollbar-thumb": "#e11d48",
            "--logo-color": "#fb7185",
            "--text-brand": "#e879f9",
            "--text-primary": "#fff1f2",
            "--text-white": "#ffffff",
            "--text-muted": "#fecdd3",
            "--text-subtle": "#f0abfc",
            "--text-subtle-hover": "#fde047",
            "--quote-author": "#fb7185",
            "--fretlabel-color": "rgba(255, 241, 242, 0.65)",
            "--mode-title-color": "#fff1f2",
            "--highscore-color": "#fff1f2",
            "--string-color": "#fde047",
            "--fret-wire-color": "#e11d48",
            "--dotcolor": "#fef08a",
            "--hover-ring": "rgba(253, 224, 71, 0.9)",
            "--selected-fill": "#fde047",
            "--selected-text": "#2b0824",
            "--wrong-fill": "#581c87",
            "--wrong-text": "#ffffff",
            "--particle-color": "#fda4af",
            "--shadow-header": "0 4px 18px rgba(225, 29, 72, 0.28)",
            "--shadow-logo": "0 0 16px rgba(251, 113, 133, 0.8)",
            "--shadow-h2": "0 0 14px rgba(232, 121, 249, 0.65)",
            "--shadow-h3": "0 4px 16px rgba(253, 224, 71, 0.5)",
            "--shadow-surface": "0 1px 14px rgba(192, 38, 211, 0.3)",
            "--shadow-fretboard": "0 0 18px rgba(225, 29, 72, 0.35)",
            "--quote-glow-1": "rgba(251, 113, 133, 0.45)",
            "--quote-glow-2": "rgba(192, 38, 211, 0.28)"
        }
    },
    {
        id: "rust-and-roses",
        name: "rust & roses",
        swatch: "#c52b22",
        disc: {
            pattern: "split",
            color1: "#6d2119",
            color2: "#160c09",
            grooveGap: 4,
            grooveContrast: 55,
            sheenStyle: "classic",
            sheenIntensity: 42,
            sheenAngle: 20,
            labelBg: "radial-gradient(circle closest-side, #e9a43b 72%, #6d2119 74%, #6d2119 94%, #e9a43b 96%)",
            labelColor: "#1a0e09"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#361610",
            "--bg-header": "#260f0b",
            "--bg-surface": "#4a1e16",
            "--bg-fretboard": "#140906",
            "--bg-open-fret": "#7d261c",
            "--bg-nut": "#e9a43b",
            "--bg-start-btn": "#661e16",
            "--bg-hover-surface": "#5e271d",
            "--bg-popup": "#381610",
            "--bg-popup-backdrop": "#160805bb",
            "--bg-contact-row": "#522118",
            "--border-header": "#a63b2d",
            "--accent": "#d4412e",
            "--accent-hover": "#f0b24d",
            "--border-popup": "#e9d3a2",
            "--border-close-btn": "#e9a43b",
            "--line-subtle": "rgba(233, 164, 59, 0.24)",
            "--scrollbar-thumb": "#b53324",
            "--logo-color": "#e8593c",
            "--text-brand": "#f0b24d",
            "--text-primary": "#f7ebd5",
            "--text-muted": "#d4b696",
            "--text-subtle": "#a68265",
            "--text-subtle-hover": "#f7c979",
            "--quote-author": "#f0b24d",
            "--fretlabel-color": "rgba(247, 235, 213, 0.64)",
            "--mode-title-color": "#f7ebd5",
            "--highscore-color": "#f7ebd5",
            "--string-color": "#e3ae5c",
            "--fret-wire-color": "#b53324",
            "--dotcolor": "#f7ebd5",
            "--hover-ring": "rgba(240, 178, 77, 0.92)",
            "--selected-fill": "#e9a43b",
            "--selected-text": "#2b0d07",
            "--wrong-fill": "#57150c",
            "--wrong-text": "#ffffff",
            "--particle-color": "#f0b24d",
            "--shadow-header": "0 4px 15px rgba(212, 65, 46, 0.22)",
            "--shadow-logo": "0 0 15px rgba(232, 89, 60, 0.65)",
            "--shadow-h2": "0 0 15px rgba(233, 164, 59, 0.35)",
            "--shadow-h3": "0 4px 15px rgba(212, 65, 46, 0.4)",
            "--shadow-surface": "0 1px 12px rgba(212, 65, 46, 0.24)",
            "--shadow-fretboard": "0 0 16px rgba(212, 65, 46, 0.32)",
            "--quote-glow-1": "rgba(233, 164, 59, 0.42)",
            "--quote-glow-2": "rgba(212, 65, 46, 0.25)"
        }
    },
    {
        id: "prism-and-pink",
        name: "prism & pink",
        swatch: "#f472b6",
        disc: {
            pattern: "solid",
            color1: "#070709",
            color2: "#1b161d",
            grooveGap: 3.5,
            grooveContrast: 60,
            sheenStyle: "classic",
            sheenIntensity: 55,
            sheenAngle: 45,
            labelBg: "radial-gradient(circle closest-side, #111115 74%, #f472b6 76%, #f472b6 94%, #ffffff 96%)",
            labelColor: "#ffffff"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#030304",
            "--bg-header": "rgba(7, 7, 9, 0.55)",
            "--bg-surface": "rgba(18, 16, 22, 0.45)",
            "--bg-fretboard": "#030304",
            "--bg-open-fret": "#241926",
            "--bg-nut": "#ffffff",
            "--bg-start-btn": "#1c1522",
            "--bg-hover-surface": "rgba(38, 30, 44, 0.65)",
            "--bg-popup": "rgba(14, 14, 20, 0.8)",
            "--bg-popup-backdrop": "#020203d9",
            "--bg-contact-row": "rgba(244, 114, 182, 0.14)",
            "--border-header": "#ffffff",
            "--accent": "#ec4899",
            "--accent-hover": "#f9a8d4",
            "--border-popup": "#ffffff",
            "--border-close-btn": "#f472b6",
            "--line-subtle": "rgba(255, 255, 255, 0.22)",
            "--scrollbar-thumb": "#f472b6",
            "--logo-color": "#ffffff",
            "--text-brand": "#f472b6",
            "--text-primary": "#ffffff",
            "--text-muted": "#e5e7eb",
            "--text-subtle": "#9ca3af",
            "--text-subtle-hover": "#f9a8d4",
            "--quote-author": "#f472b6",
            "--fretlabel-color": "rgba(255, 255, 255, 0.65)",
            "--mode-title-color": "#ffffff",
            "--highscore-color": "#ffffff",
            "--string-color": "#ffffff",
            "--fret-wire-color": "#f472b6",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(244, 114, 182, 0.92)",
            "--selected-fill": "#f472b6",
            "--selected-text": "#2e091d",
            "--wrong-fill": "#2a121e",
            "--wrong-text": "#ffffff",
            "--particle-color": "#fbcfe8",
            "--shadow-header": "0 4px 18px rgba(244, 114, 182, 0.22)",
            "--shadow-logo": "0 0 18px rgba(255, 255, 255, 0.72)",
            "--shadow-h2": "0 0 16px rgba(255, 255, 255, 0.62)",
            "--shadow-h3": "0 4px 16px rgba(244, 114, 182, 0.42)",
            "--shadow-surface": "0 1px 14px rgba(244, 114, 182, 0.18)",
            "--shadow-fretboard": "0 0 18px rgba(255, 255, 255, 0.22)",
            "--quote-glow-1": "rgba(244, 114, 182, 0.35)",
            "--quote-glow-2": "rgba(255, 255, 255, 0.18)"
        }
    },
    {
        id: "texas-shuffle",
        name: "texas shuffle",
        swatch: "#9e6b12",
        disc: {
            pattern: "radial",
            color1: "#3d1c0c",
            color2: "#0b0703",
            grooveGap: 4,
            grooveContrast: 58,
            sheenStyle: "classic",
            sheenIntensity: 52,
            sheenAngle: 120,
            labelBg: "radial-gradient(circle closest-side, #9e6b12 73%, #2b1808 75%, #2b1808 94%, #c98e24 96%)",
            labelColor: "#fff8e7"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#33220a",
            "--bg-header": "#241706",
            "--bg-surface": "#47300f",
            "--bg-fretboard": "#120c05",
            "--bg-open-fret": "#592b12",
            "--bg-nut": "#e3a634",
            "--bg-start-btn": "#47220d",
            "--bg-hover-surface": "#5c3f14",
            "--bg-popup": "#38250b",
            "--bg-popup-backdrop": "#080502cc",
            "--bg-contact-row": "#4d3410",
            "--border-header": "#b87c16",
            "--accent": "#c98e24",
            "--accent-hover": "#f5c451",
            "--border-popup": "#e3c57d",
            "--border-close-btn": "#e3a634",
            "--line-subtle": "rgba(227, 166, 52, 0.25)",
            "--scrollbar-thumb": "#a67014",
            "--logo-color": "#e3a634",
            "--text-brand": "#f5c451",
            "--text-primary": "#f7edd7",
            "--text-muted": "#ccb58c",
            "--text-subtle": "#9c835c",
            "--text-subtle-hover": "#fff0c2",
            "--quote-author": "#f5c451",
            "--fretlabel-color": "rgba(247, 237, 215, 0.64)",
            "--mode-title-color": "#f7edd7",
            "--highscore-color": "#f7edd7",
            "--string-color": "#e3a634",
            "--fret-wire-color": "#9e6b12",
            "--dotcolor": "#fff8e7",
            "--hover-ring": "rgba(245, 196, 81, 0.9)",
            "--selected-fill": "#e3a634",
            "--selected-text": "#241204",
            "--wrong-fill": "#36130b",
            "--wrong-text": "#ffffff",
            "--particle-color": "#e3c57d",
            "--shadow-header": "0 4px 16px rgba(184, 124, 22, 0.24)",
            "--shadow-logo": "0 0 15px rgba(212, 148, 36, 0.58)",
            "--shadow-h2": "0 0 13px rgba(247, 237, 215, 0.45)",
            "--shadow-h3": "0 4px 14px rgba(227, 166, 52, 0.36)",
            "--shadow-surface": "0 1px 12px rgba(184, 124, 22, 0.22)",
            "--shadow-fretboard": "0 0 16px rgba(184, 124, 22, 0.28)",
            "--quote-glow-1": "rgba(212, 148, 36, 0.36)",
            "--quote-glow-2": "rgba(143, 94, 13, 0.22)"
        }
    },
    {
        id: "cowboys-and-steel",
        name: "cowboys & steel",
        swatch: "#71717a",
        disc: {
            pattern: "solid",
            color1: "#18181c",
            color2: "#3f3f46",
            grooveGap: 3,
            grooveContrast: 68,
            sheenStyle: "classic",
            sheenIntensity: 48,
            sheenAngle: 30,
            labelBg: "radial-gradient(circle closest-side, #52525b 74%, #18181c 76%, #18181c 94%, #a1a1aa 96%)",
            labelColor: "#fafafa"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#18181d",
            "--bg-header": "#111115",
            "--bg-surface": "#23232a",
            "--bg-fretboard": "#09090b",
            "--bg-open-fret": "#32323d",
            "--bg-nut": "#c4c4ce",
            "--bg-start-btn": "#262630",
            "--bg-hover-surface": "#30303a",
            "--bg-popup": "#1f1f26",
            "--bg-popup-backdrop": "#060608cc",
            "--bg-contact-row": "#2b2b34",
            "--border-header": "#71717a",
            "--accent": "#8e8e99",
            "--accent-hover": "#f4f4f5",
            "--border-popup": "#e4e4e7",
            "--border-close-btn": "#d4d4d8",
            "--line-subtle": "rgba(180, 180, 190, 0.22)",
            "--scrollbar-thumb": "#63636e",
            "--logo-color": "#c4c4ce",
            "--text-brand": "#e4e4e7",
            "--text-primary": "#f4f4f5",
            "--text-muted": "#b4b4be",
            "--text-subtle": "#7c7c87",
            "--text-subtle-hover": "#ffffff",
            "--quote-author": "#d4d4d8",
            "--fretlabel-color": "rgba(244, 244, 245, 0.62)",
            "--mode-title-color": "#f4f4f5",
            "--highscore-color": "#f4f4f5",
            "--string-color": "#c4c4ce",
            "--fret-wire-color": "#71717a",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(228, 228, 231, 0.9)",
            "--selected-fill": "#e4e4e7",
            "--selected-text": "#18181f",
            "--wrong-fill": "#3f1d1d",
            "--wrong-text": "#ffffff",
            "--particle-color": "#e4e4e7",
            "--shadow-header": "0 4px 16px rgba(0, 0, 0, 0.45)",
            "--shadow-logo": "0 0 15px rgba(180, 180, 190, 0.5)",
            "--shadow-h2": "0 0 14px rgba(244, 244, 245, 0.42)",
            "--shadow-h3": "0 4px 15px rgba(212, 212, 216, 0.35)",
            "--shadow-surface": "0 1px 12px rgba(0, 0, 0, 0.38)",
            "--shadow-fretboard": "0 0 16px rgba(113, 113, 122, 0.28)",
            "--quote-glow-1": "rgba(180, 180, 190, 0.3)",
            "--quote-glow-2": "rgba(82, 82, 91, 0.2)"
        }
    },
    {
        id: "midnight-slow-blues",
        name: "midnight slow blues",
        swatch: "#1d4ed8",
        disc: {
            pattern: "radial",
            color1: "#172d66",
            color2: "#050917",
            grooveGap: 4.5,
            grooveContrast: 52,
            sheenStyle: "soft",
            sheenIntensity: 48,
            sheenAngle: 75,
            labelBg: "radial-gradient(circle closest-side, #1d4ed8 0%, #091026 100%)",
            labelColor: "#eff6ff"
        },
        vars: {
            "--bg-body": "#102866",
            "--bg-header": "#0b1c4a",
            "--bg-surface": "#18398a",
            "--bg-fretboard": "#060d21",
            "--bg-open-fret": "#1e429c",
            "--bg-nut": "#60a5fa",
            "--bg-start-btn": "#172d66",
            "--bg-hover-surface": "#214bb3",
            "--bg-popup": "#132d70",
            "--bg-popup-backdrop": "#040712cc",
            "--bg-contact-row": "#1d429c",
            "--border-header": "#3b82f6",
            "--accent": "#2563eb",
            "--accent-hover": "#93c5fd",
            "--border-popup": "#bfdbfe",
            "--border-close-btn": "#60a5fa",
            "--line-subtle": "rgba(147, 197, 253, 0.28)",
            "--scrollbar-thumb": "#2563eb",
            "--logo-color": "#60a5fa",
            "--text-brand": "#93c5fd",
            "--text-primary": "#eff6ff",
            "--text-white": "#ffffff",
            "--text-muted": "#bfdbfe",
            "--text-subtle": "#7aa2e3",
            "--text-subtle-hover": "#dbeafe",
            "--quote-author": "#93c5fd",
            "--fretlabel-color": "rgba(239, 246, 255, 0.65)",
            "--mode-title-color": "#eff6ff",
            "--highscore-color": "#eff6ff",
            "--string-color": "#93c5fd",
            "--fret-wire-color": "#3b82f6",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(147, 197, 253, 0.92)",
            "--selected-fill": "#60a5fa",
            "--selected-text": "#08193d",
            "--wrong-fill": "#1e1b4b",
            "--wrong-text": "#ffffff",
            "--particle-color": "#bfdbfe",
            "--shadow-header": "0 4px 16px rgba(37, 99, 235, 0.28)",
            "--shadow-logo": "0 0 16px rgba(96, 165, 250, 0.72)",
            "--shadow-h2": "0 0 14px rgba(239, 246, 255, 0.55)",
            "--shadow-h3": "0 4px 15px rgba(147, 197, 253, 0.48)",
            "--shadow-surface": "0 1px 12px rgba(37, 99, 235, 0.28)",
            "--shadow-fretboard": "0 0 16px rgba(37, 99, 235, 0.36)",
            "--quote-glow-1": "rgba(96, 165, 250, 0.44)",
            "--quote-glow-2": "rgba(37, 99, 235, 0.26)"
        }
    },
    {
        id: "evermind",
        name: "evermind",
        swatch: "#0284c7",
        disc: {
            pattern: "radial",
            color1: "#0284c7",
            color2: "#05111a",
            grooveGap: 4,
            grooveContrast: 46,
            sheenStyle: "soft",
            sheenIntensity: 58,
            sheenAngle: 200,
            labelBg: "radial-gradient(circle closest-side, #38bdf8 72%, #081c2b 74%, #081c2b 94%, #38bdf8 96%)",
            labelColor: "#05111a"
        },
        vars: {
            "--bg-body": "#092133",
            "--bg-header": "rgba(13, 44, 68, 0.6)",
            "--bg-surface": "rgba(20, 62, 94, 0.5)",
            "--bg-fretboard": "#061521",
            "--bg-open-fret": "#0e4a6e",
            "--bg-nut": "#38bdf8",
            "--bg-start-btn": "#0b3954",
            "--bg-hover-surface": "rgba(28, 84, 125, 0.68)",
            "--bg-popup": "rgba(15, 48, 74, 0.82)",
            "--bg-popup-backdrop": "#040d14bb",
            "--bg-contact-row": "rgba(56, 189, 248, 0.18)",
            "--border-header": "#0ea5e9",
            "--accent": "#0284c7",
            "--accent-hover": "#7dd3fc",
            "--border-popup": "#bae6fd",
            "--border-close-btn": "#7dd3fc",
            "--line-subtle": "rgba(56, 189, 248, 0.28)",
            "--scrollbar-thumb": "#0284c7",
            "--logo-color": "#38bdf8",
            "--text-brand": "#7dd3fc",
            "--text-primary": "#f0f9ff",
            "--text-white": "#ffffff",
            "--text-muted": "#bae6fd",
            "--text-subtle": "#72add1",
            "--text-subtle-hover": "#fde047",
            "--quote-author": "#7dd3fc",
            "--fretlabel-color": "rgba(240, 249, 255, 0.64)",
            "--mode-title-color": "#f0f9ff",
            "--highscore-color": "#f0f9ff",
            "--string-color": "#38bdf8",
            "--fret-wire-color": "#0284c7",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(125, 211, 252, 0.9)",
            "--selected-fill": "#38bdf8",
            "--selected-text": "#062133",
            "--wrong-fill": "#132a3a",
            "--wrong-text": "#ffffff",
            "--particle-color": "#bae6fd",
            "--shadow-header": "0 4px 16px rgba(2, 132, 199, 0.26)",
            "--shadow-logo": "0 0 16px rgba(56, 189, 248, 0.72)",
            "--shadow-h2": "0 0 14px rgba(240, 249, 255, 0.55)",
            "--shadow-h3": "0 4px 15px rgba(56, 189, 248, 0.45)",
            "--shadow-surface": "0 1px 12px rgba(2, 132, 199, 0.25)",
            "--shadow-fretboard": "0 0 16px rgba(2, 132, 199, 0.34)",
            "--quote-glow-1": "rgba(56, 189, 248, 0.42)",
            "--quote-glow-2": "rgba(2, 132, 199, 0.25)"
        }
    },
    {
        id: "stairway",
        name: "stairway",
        swatch: "#7dd3fc",
        disc: {
            pattern: "radial",
            color1: "#254b73",
            color2: "#0a131f",
            grooveGap: 4,
            grooveContrast: 44,
            sheenStyle: "soft",
            sheenIntensity: 62,
            sheenAngle: 300,
            labelBg: "radial-gradient(circle closest-side, #93c5fd 73%, #172b42 75%, #172b42 94%, #93c5fd 96%)",
            labelColor: "#0a131f"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#1b3659",
            "--bg-header": "#142842",
            "--bg-surface": "#254875",
            "--bg-fretboard": "#0c1726",
            "--bg-open-fret": "#2f6094",
            "--bg-nut": "#bae6fd",
            "--bg-start-btn": "#204266",
            "--bg-hover-surface": "#2e5991",
            "--bg-popup": "#1d385c",
            "--bg-popup-backdrop": "#070e17cc",
            "--bg-contact-row": "#284e7d",
            "--border-header": "#7dd3fc",
            "--accent": "#3b82f6",
            "--accent-hover": "#e0f2fe",
            "--border-popup": "#e0f2fe",
            "--border-close-btn": "#bae6fd",
            "--line-subtle": "rgba(186, 230, 253, 0.28)",
            "--scrollbar-thumb": "#60a5fa",
            "--logo-color": "#93c5fd",
            "--text-brand": "#bae6fd",
            "--text-primary": "#f0f9ff",
            "--text-muted": "#cbe6fc",
            "--text-subtle": "#86aed9",
            "--text-subtle-hover": "#ffffff",
            "--quote-author": "#bae6fd",
            "--fretlabel-color": "rgba(240, 249, 255, 0.66)",
            "--mode-title-color": "#f0f9ff",
            "--highscore-color": "#f0f9ff",
            "--string-color": "#bae6fd",
            "--fret-wire-color": "#60a5fa",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(186, 230, 253, 0.92)",
            "--selected-fill": "#93c5fd",
            "--selected-text": "#0c2340",
            "--wrong-fill": "#172554",
            "--wrong-text": "#ffffff",
            "--particle-color": "#e0f2fe",
            "--shadow-header": "0 4px 16px rgba(125, 211, 252, 0.24)",
            "--shadow-logo": "0 0 16px rgba(147, 197, 253, 0.72)",
            "--shadow-h2": "0 0 14px rgba(240, 249, 255, 0.56)",
            "--shadow-h3": "0 4px 15px rgba(147, 197, 253, 0.45)",
            "--shadow-surface": "0 1px 12px rgba(125, 211, 252, 0.24)",
            "--shadow-fretboard": "0 0 16px rgba(125, 211, 252, 0.3)",
            "--quote-glow-1": "rgba(147, 197, 253, 0.42)",
            "--quote-glow-2": "rgba(96, 165, 250, 0.24)"
        }
    },
    {
        id: "schism",
        name: "schism",
        swatch: "#4338ca",
        disc: {
            pattern: "radial",
            color1: "#2e2469",
            color2: "#070818",
            grooveGap: 3.5,
            grooveContrast: 56,
            sheenStyle: "holo",
            sheenIntensity: 42,
            sheenAngle: 90,
            labelBg: "radial-gradient(circle closest-side, #4338ca 72%, #818cf8 74%, #818cf8 94%, #4338ca 96%)",
            labelColor: "#eef2ff"
        },
        vars: {
            "--bg-body": "#171c4f",
            "--bg-header": "rgba(23, 28, 79, 0.62)",
            "--bg-surface": "rgba(38, 46, 122, 0.52)",
            "--bg-fretboard": "#090b21",
            "--bg-open-fret": "#372c80",
            "--bg-nut": "#818cf8",
            "--bg-start-btn": "#282063",
            "--bg-hover-surface": "rgba(54, 65, 168, 0.72)",
            "--bg-popup": "rgba(28, 34, 92, 0.84)",
            "--bg-popup-backdrop": "#060714bb",
            "--bg-contact-row": "rgba(129, 140, 248, 0.2)",
            "--border-header": "#6366f1",
            "--accent": "#4f46e5",
            "--accent-hover": "#c7d2fe",
            "--border-popup": "#e0e7ff",
            "--border-close-btn": "#a5b4fc",
            "--line-subtle": "rgba(129, 140, 248, 0.28)",
            "--scrollbar-thumb": "#4f46e5",
            "--logo-color": "#a5b4fc",
            "--text-brand": "#a5b4fc",
            "--text-primary": "#eef2ff",
            "--text-muted": "#c7d2fe",
            "--text-subtle": "#8892c9",
            "--text-subtle-hover": "#fbbf24",
            "--quote-author": "#c7d2fe",
            "--fretlabel-color": "rgba(238, 242, 255, 0.64)",
            "--mode-title-color": "#eef2ff",
            "--highscore-color": "#eef2ff",
            "--string-color": "#a5b4fc",
            "--fret-wire-color": "#6366f1",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(165, 180, 252, 0.9)",
            "--selected-fill": "#818cf8",
            "--selected-text": "#121038",
            "--wrong-fill": "#3b1d2a",
            "--wrong-text": "#ffffff",
            "--particle-color": "#e0e7ff",
            "--shadow-header": "0 4px 16px rgba(99, 102, 241, 0.26)",
            "--shadow-logo": "0 0 16px rgba(165, 180, 252, 0.72)",
            "--shadow-h2": "0 0 14px rgba(238, 242, 255, 0.58)",
            "--shadow-h3": "0 4px 15px rgba(165, 180, 252, 0.48)",
            "--shadow-surface": "0 1px 12px rgba(99, 102, 241, 0.26)",
            "--shadow-fretboard": "0 0 16px rgba(99, 102, 241, 0.34)",
            "--quote-glow-1": "rgba(165, 180, 252, 0.45)",
            "--quote-glow-2": "rgba(251, 191, 36, 0.18)"
        }
    },
    {
        id: "black-and-white",
        name: "black and white",
        swatch: "#ffffff",
        disc: {
            pattern: "solid",
            color1: "#141414",
            color2: "#2c2c2c",
            grooveGap: 4,
            grooveContrast: 62,
            sheenStyle: "classic",
            sheenIntensity: 50,
            sheenAngle: 35,
            labelBg: "radial-gradient(circle closest-side, #f4f4f5 73%, #171717 75%, #171717 94%, #f4f4f5 96%)",
            labelColor: "#111111"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#080808",
            "--bg-header": "#000000",
            "--bg-surface": "#171717",
            "--bg-fretboard": "#080808",
            "--bg-open-fret": "#303030",
            "--bg-nut": "#eeeeee",
            "--bg-start-btn": "#252525",
            "--bg-hover-surface": "#292929",
            "--bg-popup": "#171717",
            "--bg-popup-backdrop": "#000000aa",
            "--bg-contact-row": "#333333",
            "--border-header": "#444444",
            "--accent": "#bdbdbd",
            "--accent-hover": "#ffffff",
            "--border-popup": "#ffffff",
            "--border-close-btn": "#ffffff",
            "--line-subtle": "rgba(255, 255, 255, 0.2)",
            "--scrollbar-thumb": "#777777",
            "--logo-color": "#ffffff",
            "--text-brand": "#ffffff",
            "--text-primary": "#eeeeee",
            "--text-muted": "#aaaaaa",
            "--text-subtle": "#888888",
            "--text-subtle-hover": "#ffffff",
            "--quote-author": "#bbbbbb",
            "--fretlabel-color": "rgba(255, 255, 255, 0.55)",
            "--mode-title-color": "#eeeeee",
            "--highscore-color": "#eeeeee",
            "--string-color": "#aaaaaa",
            "--fret-wire-color": "#ffffff",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(255, 255, 255, 0.9)",
            "--selected-fill": "#ffffff",
            "--selected-text": "#111111",
            "--wrong-fill": "#333333",
            "--wrong-text": "#ffffff",
            "--particle-color": "#ffffff",
            "--shadow-header": "0 4px 15px rgba(255, 255, 255, 0.06)",
            "--shadow-logo": "0 0 12px rgba(255, 255, 255, 0.3)",
            "--shadow-h2": "0 0 12px rgba(255, 255, 255, 0.2)",
            "--shadow-h3": "0 4px 12px rgba(255, 255, 255, 0.2)",
            "--shadow-surface": "0 1px 12px rgba(255, 255, 255, 0.08)",
            "--shadow-fretboard": "0 0 15px rgba(255, 255, 255, 0.12)",
            "--quote-glow-1": "rgba(255, 255, 255, 0.2)",
            "--quote-glow-2": "rgba(255, 255, 255, 0.1)"
        }
    },
    {
        id: "shabbat",
        name: "shabbat",
        swatch: "#9333ea",
        disc: {
            pattern: "radial",
            color1: "#4c1d95",
            color2: "#09070d",
            grooveGap: 3.5,
            grooveContrast: 64,
            sheenStyle: "classic",
            sheenIntensity: 45,
            sheenAngle: 45,
            labelBg: "radial-gradient(circle closest-side, #7e22ce 73%, #181024 75%, #181024 94%, #d8b4fe 96%)",
            labelColor: "#f5f3ff"
        },
        vars: {
            "--bg-body": "#2c1452",
            "--bg-header": "#1e0d38",
            "--bg-surface": "#3d1c70",
            "--bg-fretboard": "#0b0812",
            "--bg-open-fret": "#4c1d95",
            "--bg-nut": "#c084fc",
            "--bg-start-btn": "#3b1764",
            "--bg-hover-surface": "#4f258f",
            "--bg-popup": "#2a134d",
            "--bg-popup-backdrop": "#050308cc",
            "--bg-contact-row": "#44207a",
            "--border-header": "#9333ea",
            "--accent": "#7e22ce",
            "--accent-hover": "#e9d5ff",
            "--border-popup": "#d8b4fe",
            "--border-close-btn": "#c084fc",
            "--line-subtle": "rgba(216, 180, 254, 0.26)",
            "--scrollbar-thumb": "#9333ea",
            "--logo-color": "#c084fc",
            "--text-brand": "#d8b4fe",
            "--text-primary": "#f5ebff",
            "--text-muted": "#d4c2f5",
            "--text-subtle": "#9d87c4",
            "--text-subtle-hover": "#ffffff",
            "--quote-author": "#d8b4fe",
            "--fretlabel-color": "rgba(245, 235, 255, 0.64)",
            "--mode-title-color": "#f5ebff",
            "--highscore-color": "#f5ebff",
            "--string-color": "#d8b4fe",
            "--fret-wire-color": "#9333ea",
            "--dotcolor": "#f5f3ff",
            "--hover-ring": "rgba(216, 180, 254, 0.92)",
            "--selected-fill": "#c084fc",
            "--selected-text": "#24093d",
            "--wrong-fill": "#3b0764",
            "--wrong-text": "#ffffff",
            "--particle-color": "#e9d5ff",
            "--shadow-header": "0 4px 16px rgba(147, 51, 234, 0.28)",
            "--shadow-logo": "0 0 16px rgba(192, 132, 252, 0.72)",
            "--shadow-h2": "0 0 14px rgba(216, 180, 254, 0.45)",
            "--shadow-h3": "0 4px 15px rgba(216, 180, 254, 0.38)",
            "--shadow-surface": "0 1px 12px rgba(147, 51, 234, 0.26)",
            "--shadow-fretboard": "0 0 16px rgba(147, 51, 234, 0.32)",
            "--quote-glow-1": "rgba(192, 132, 252, 0.44)",
            "--quote-glow-2": "rgba(147, 51, 234, 0.2)"
        }
    },
    {
        id: "gone",
        name: "gone",
        swatch: "#d4af37",
        disc: {
            pattern: "radial",
            color1: "#27272a",
            color2: "#09090b",
            grooveGap: 3.5,
            grooveContrast: 60,
            sheenStyle: "classic",
            sheenIntensity: 68,
            sheenAngle: 55,
            labelBg: "radial-gradient(circle closest-side, #d4af37 73%, #18181b 75%, #18181b 94%, #e4e4e7 96%)",
            labelColor: "#111111"
        },
        vars: {
            "--bg-body": "#1f1c11",
            "--bg-header": "rgba(31, 28, 17, 0.72)",
            "--bg-surface": "rgba(54, 48, 27, 0.6)",
            "--bg-fretboard": "#08080a",
            "--bg-open-fret": "#332c19",
            "--bg-nut": "#eab308",
            "--bg-start-btn": "#2e2510",
            "--bg-hover-surface": "rgba(76, 68, 38, 0.78)",
            "--bg-popup": "rgba(43, 38, 21, 0.88)",
            "--bg-popup-backdrop": "#040406cc",
            "--bg-contact-row": "rgba(212, 175, 55, 0.16)",
            "--border-header": "#d4af37",
            "--accent": "#d4af37",
            "--accent-hover": "#fef08a",
            "--border-popup": "#e4e4e7",
            "--border-close-btn": "#d4af37",
            "--line-subtle": "rgba(234, 179, 8, 0.25)",
            "--scrollbar-thumb": "#d4af37",
            "--logo-color": "#f3d26b",
            "--text-brand": "#eab308",
            "--text-primary": "#faf7ed",
            "--text-muted": "#ded6ba",
            "--text-subtle": "#9e9476",
            "--text-subtle-hover": "#fef08a",
            "--quote-author": "#eab308",
            "--fretlabel-color": "rgba(250, 247, 237, 0.64)",
            "--mode-title-color": "#faf7ed",
            "--highscore-color": "#faf7ed",
            "--string-color": "#e5c158",
            "--fret-wire-color": "#b89222",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(234, 179, 8, 0.92)",
            "--selected-fill": "#eab308",
            "--selected-text": "#261b04",
            "--wrong-fill": "#3b1219",
            "--wrong-text": "#ffffff",
            "--particle-color": "#fef08a",
            "--shadow-header": "0 4px 16px rgba(212, 175, 55, 0.2)",
            "--shadow-logo": "0 0 16px rgba(243, 210, 107, 0.65)",
            "--shadow-h2": "0 0 14px rgba(250, 247, 237, 0.5)",
            "--shadow-h3": "0 4px 15px rgba(234, 179, 8, 0.38)",
            "--shadow-surface": "0 1px 12px rgba(212, 175, 55, 0.2)",
            "--shadow-fretboard": "0 0 16px rgba(212, 175, 55, 0.26)",
            "--quote-glow-1": "rgba(234, 179, 8, 0.38)",
            "--quote-glow-2": "rgba(243, 210, 107, 0.2)"
        }
    },
    {
        id: "fusion",
        name: "fusion",
        swatch: "#22d3ee",
        disc: {
            pattern: "radial",
            color1: "#3b1742",
            color2: "#0d0914",
            grooveGap: 3.5,
            grooveContrast: 52,
            sheenStyle: "holo",
            sheenIntensity: 55,
            sheenAngle: 65,
            labelBg: "radial-gradient(circle closest-side, #0891b2 73%, #2b1030 75%, #2b1030 94%, #f59e0b 96%)",
            labelColor: "#ecfeff"
        },
        vars: {
            "--bg-body": "#1d1438",
            "--bg-header": "rgba(29, 20, 56, 0.38)",
            "--bg-surface": "rgba(52, 34, 94, 0.3)",
            "--bg-fretboard": "#0b0812",
            "--bg-open-fret": "#461a4f",
            "--bg-nut": "#f59e0b",
            "--bg-start-btn": "#321338",
            "--bg-hover-surface": "rgba(74, 48, 128, 0.5)",
            "--bg-popup": "rgba(38, 26, 72, 0.68)",
            "--bg-popup-backdrop": "#06040acc",
            "--bg-contact-row": "rgba(34, 211, 238, 0.14)",
            "--border-header": "rgba(34, 211, 238, 0.45)",
            "--accent": "#0891b2",
            "--accent-hover": "#67e8f9",
            "--border-popup": "#fde68a",
            "--border-close-btn": "#22d3ee",
            "--line-subtle": "rgba(34, 211, 238, 0.26)",
            "--scrollbar-thumb": "#0891b2",
            "--logo-color": "#22d3ee",
            "--text-brand": "#fbbf24",
            "--text-primary": "#f8fafc",
            "--text-muted": "#cbd5e1",
            "--text-subtle": "#9e8ec0",
            "--text-subtle-hover": "#67e8f9",
            "--quote-author": "#22d3ee",
            "--fretlabel-color": "rgba(248, 250, 252, 0.64)",
            "--mode-title-color": "#f8fafc",
            "--highscore-color": "#f8fafc",
            "--string-color": "#67e8f9",
            "--fret-wire-color": "#f59e0b",
            "--dotcolor": "#fef08a",
            "--hover-ring": "rgba(34, 211, 238, 0.9)",
            "--selected-fill": "#fbbf24",
            "--selected-text": "#291704",
            "--wrong-fill": "#4a1226",
            "--wrong-text": "#ffffff",
            "--particle-color": "#a5f3fc",
            "--shadow-header": "0 4px 16px rgba(34, 211, 238, 0.24)",
            "--shadow-logo": "0 0 16px rgba(34, 211, 238, 0.72)",
            "--shadow-h2": "0 0 14px rgba(253, 230, 138, 0.42)",
            "--shadow-h3": "0 4px 15px rgba(251, 191, 36, 0.4)",
            "--shadow-surface": "0 1px 12px rgba(34, 211, 238, 0.25)",
            "--shadow-fretboard": "0 0 16px rgba(34, 211, 238, 0.3)",
            "--quote-glow-1": "rgba(34, 211, 238, 0.38)",
            "--quote-glow-2": "rgba(251, 191, 36, 0.22)"
        }
    },
    {
        id: "high-voltage",
        name: "high voltage",
        swatch: "#ef4444",
        disc: {
            pattern: "solid",
            color1: "#111113",
            color2: "#26262a",
            grooveGap: 4,
            grooveContrast: 62,
            sheenStyle: "classic",
            sheenIntensity: 54,
            sheenAngle: 30,
            labelBg: "radial-gradient(circle closest-side, #dc2626 73%, #111113 75%, #111113 94%, #facc15 96%)",
            labelColor: "#ffffff"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#09090b",
            "--bg-header": "#121215",
            "--bg-surface": "#1c1c21",
            "--bg-fretboard": "#060608",
            "--bg-open-fret": "#4a1313",
            "--bg-nut": "#facc15",
            "--bg-start-btn": "#3b0d0d",
            "--bg-hover-surface": "#282830",
            "--bg-popup": "#17171c",
            "--bg-popup-backdrop": "#050507cc",
            "--bg-contact-row": "#2a1618",
            "--border-header": "#ef4444",
            "--accent": "#dc2626",
            "--accent-hover": "#fde047",
            "--border-popup": "#facc15",
            "--border-close-btn": "#facc15",
            "--line-subtle": "rgba(250, 204, 21, 0.24)",
            "--scrollbar-thumb": "#dc2626",
            "--logo-color": "#ef4444",
            "--text-brand": "#facc15",
            "--text-primary": "#ffffff",
            "--text-muted": "#d4d4d8",
            "--text-subtle": "#9696a1",
            "--text-subtle-hover": "#fef08a",
            "--quote-author": "#f87171",
            "--fretlabel-color": "rgba(255, 255, 255, 0.64)",
            "--mode-title-color": "#ffffff",
            "--highscore-color": "#ffffff",
            "--string-color": "#e4e4e7",
            "--fret-wire-color": "#ef4444",
            "--dotcolor": "#facc15",
            "--hover-ring": "rgba(250, 204, 21, 0.92)",
            "--selected-fill": "#ef4444",
            "--selected-text": "#fffbeb",
            "--wrong-fill": "#27272a",
            "--wrong-text": "#ffffff",
            "--particle-color": "#fef08a",
            "--shadow-header": "0 4px 16px rgba(220, 38, 38, 0.26)",
            "--shadow-logo": "0 0 16px rgba(239, 68, 68, 0.72)",
            "--shadow-h2": "0 0 14px rgba(250, 204, 21, 0.42)",
            "--shadow-h3": "0 4px 15px rgba(239, 68, 68, 0.42)",
            "--shadow-surface": "0 1px 12px rgba(220, 38, 38, 0.24)",
            "--shadow-fretboard": "0 0 16px rgba(250, 204, 21, 0.24)",
            "--quote-glow-1": "rgba(239, 68, 68, 0.42)",
            "--quote-glow-2": "rgba(250, 204, 21, 0.22)"
        }
    },
    {
        id: "scorpio",
        name: "scorpio",
        swatch: "#f97316",
        disc: {
            pattern: "radial",
            color1: "#7c2d12",
            color2: "#0c0706",
            grooveGap: 3.5,
            grooveContrast: 60,
            sheenStyle: "classic",
            sheenIntensity: 56,
            sheenAngle: 40,
            labelBg: "radial-gradient(circle closest-side, #ea580c 73%, #1c100d 75%, #1c100d 94%, #fed7aa 96%)",
            labelColor: "#fff7ed"
        },
        vars: {
            "--bg-body": "#36160a",
            "--bg-header": "#240e06",
            "--bg-surface": "#4d1f0e",
            "--bg-fretboard": "#0c0605",
            "--bg-open-fret": "#8c3314",
            "--bg-nut": "#fb923c",
            "--bg-start-btn": "#591d0a",
            "--bg-hover-surface": "#632812",
            "--bg-popup": "#3b170a",
            "--bg-popup-backdrop": "#050302cc",
            "--bg-contact-row": "#542210",
            "--border-header": "#f97316",
            "--accent": "#ea580c",
            "--accent-hover": "#fdba74",
            "--border-popup": "#fed7aa",
            "--border-close-btn": "#fb923c",
            "--line-subtle": "rgba(251, 146, 60, 0.26)",
            "--scrollbar-thumb": "#ea580c",
            "--logo-color": "#fb923c",
            "--text-brand": "#fdba74",
            "--text-primary": "#fff7ed",
            "--text-muted": "#fed7aa",
            "--text-subtle": "#b88a76",
            "--text-subtle-hover": "#ffedd5",
            "--quote-author": "#fdba74",
            "--fretlabel-color": "rgba(255, 247, 237, 0.64)",
            "--mode-title-color": "#fff7ed",
            "--highscore-color": "#fff7ed",
            "--string-color": "#fdba74",
            "--fret-wire-color": "#ea580c",
            "--dotcolor": "#ffffff",
            "--hover-ring": "rgba(251, 146, 60, 0.92)",
            "--selected-fill": "#f97316",
            "--selected-text": "#2b0d04",
            "--wrong-fill": "#27272a",
            "--wrong-text": "#ffffff",
            "--particle-color": "#ffedd5",
            "--shadow-header": "0 4px 16px rgba(249, 115, 22, 0.26)",
            "--shadow-logo": "0 0 16px rgba(249, 115, 22, 0.72)",
            "--shadow-h2": "0 0 14px rgba(255, 247, 237, 0.45)",
            "--shadow-h3": "0 4px 15px rgba(251, 146, 60, 0.4)",
            "--shadow-surface": "0 1px 12px rgba(249, 115, 22, 0.24)",
            "--shadow-fretboard": "0 0 16px rgba(234, 88, 12, 0.3)",
            "--quote-glow-1": "rgba(249, 115, 22, 0.42)",
            "--quote-glow-2": "rgba(234, 88, 12, 0.24)"
        }
    },
    {
        id: "white-and-black",
        name: "white and black",
        swatch: "#111111",
        disc: {
            pattern: "solid",
            color1: "#f4f4f6",
            color2: "#d4d4d8",
            grooveGap: 4,
            grooveContrast: 48,
            sheenStyle: "classic",
            sheenIntensity: 42,
            sheenAngle: 35,
            labelBg: "radial-gradient(circle closest-side, #18181b 73%, #f4f4f6 75%, #f4f4f6 94%, #18181b 96%)",
            labelColor: "#ffffff"
        },
        vars: {
            ...BASE_THEME_VARS,
            "--bg-body": "#f4f4f6",
            "--bg-header": "#ffffff",
            "--bg-surface": "#fafafa",
            "--card-bg-muted": "#f9f9fb",
            "--bg-fretboard": "#e4e4e7",
            "--bg-open-fret": "#d4d4d8",
            "--bg-nut": "#18181b",
            "--bg-start-btn": "#e4e4e7",
            "--bg-hover-surface": "#ececef",
            "--bg-popup": "#ffffff",
            "--bg-popup-backdrop": "rgba(24, 24, 27, 0.45)",
            "--bg-contact-row": "#e4e4e7",
            "--border-header": "#18181b",
            "--accent": "#18181b",
            "--accent-hover": "#3f3f46",
            "--border-popup": "#18181b",
            "--border-close-btn": "#18181b",
            "--line-subtle": "rgba(24, 24, 27, 0.18)",
            "--scrollbar-thumb": "#3f3f46",
            "--logo-color": "#111111",
            "--text-brand": "#111111",
            "--text-primary": "#111111",
            "--text-white": "#ffffff",
            "--text-muted": "#3f3f46",
            "--text-subtle": "#52525b",
            "--text-subtle-hover": "#000000",
            "--quote-author": "#27272a",
            "--fretlabel-color": "rgba(17, 17, 17, 0.68)",
            "--mode-title-color": "#111111",
            "--highscore-color": "#111111",
            "--string-color": "#27272a",
            "--fret-wire-color": "#18181b",
            "--dotcolor": "#111111",
            "--hover-ring": "rgba(17, 17, 17, 0.85)",
            "--selected-fill": "#111111",
            "--selected-text": "#ffffff",
            "--wrong-fill": "#fca5a5",
            "--wrong-text": "#111111",
            "--particle-color": "#eef2f7",
            "--shadow-header": "0 4px 15px rgba(0, 0, 0, 0.08)",
            "--shadow-logo": "0 0 12px rgba(0, 0, 0, 0.18)",
            "--shadow-h2": "0 0 10px rgba(0, 0, 0, 0.12)",
            "--shadow-h3": "0 2px 10px rgba(0, 0, 0, 0.14)",
            "--shadow-surface": "0 1px 12px rgba(0, 0, 0, 0.08)",
            "--shadow-fretboard": "0 0 15px rgba(0, 0, 0, 0.12)",
            "--quote-glow-1": "rgba(24, 24, 27, 0.16)",
            "--quote-glow-2": "rgba(24, 24, 27, 0.08)"
        }
    }
];

function buildDiscBaseBackground(disc = {}) {
    const c1 = disc.color1 || "#151518";
    const c2 = disc.color2 || "#2a2a32";
    switch (disc.pattern) {
        case "radial":
            return `radial-gradient(circle closest-side, ${c1} 28%, ${c2} 100%)`;
        case "split":
            return `linear-gradient(90deg, ${c1} 50%, ${c2} 50%)`;
        case "pinwheel":
            return `repeating-conic-gradient(${c1} 0deg 30deg, ${c2} 30deg 60deg)`;
        case "solid":
        default:
            return c1;
    }
}

function buildDiscSheenBackground(disc = {}) {
    const style = disc.sheenStyle || "classic";
    const intensity = ((disc.sheenIntensity ?? 45) / 100) * 0.45;
    const angle = disc.sheenAngle ?? 35;

    if (style === "soft") {
        return `conic-gradient(
            from ${angle}deg,
            rgba(255, 255, 255, ${(intensity * 0.85).toFixed(2)}) 0deg,
            transparent 85deg,
            rgba(255, 255, 255, ${(intensity * 0.25).toFixed(2)}) 180deg,
            transparent 270deg
        )`;
    }
    if (style === "holo") {
        const h = (intensity * 0.9).toFixed(2);
        return `conic-gradient(
            from ${angle}deg,
            transparent 0deg,
            rgba(255, 40, 150, ${h}) 18deg,
            rgba(0, 240, 255, ${h}) 38deg,
            rgba(255, 230, 0, ${h}) 58deg,
            transparent 82deg,
            transparent 180deg,
            rgba(255, 40, 150, ${h}) 198deg,
            rgba(0, 240, 255, ${h}) 218deg,
            rgba(255, 230, 0, ${h}) 238deg,
            transparent 262deg
        )`;
    }
    return `conic-gradient(
        from ${angle}deg,
        transparent 0deg,
        rgba(255, 255, 255, ${intensity.toFixed(2)}) 24deg,
        transparent 56deg,
        transparent 180deg,
        rgba(255, 255, 255, ${intensity.toFixed(2)}) 204deg,
        transparent 236deg
    )`;
}

function injectVinylPressingStyles() {
    let styleEl = document.getElementById("frets-vinyl-pressing-style");
    if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "frets-vinyl-pressing-style";
        document.head.appendChild(styleEl);
    }

    const grooveMask = `radial-gradient(circle closest-side, transparent 0%, transparent 39%, #000 40.5%, #000 96.5%, transparent 97.5%)`;

    const baseSharedRule = `
        .theme-vinyl-disc {
            position: absolute;
            flex-shrink: 0;
            overflow: hidden;
        }
    `;

    const rules = SITE_THEMES.map(theme => {
        const d = theme.disc || {};
        const gap = d.grooveGap ?? 4;
        const contrast = (d.grooveContrast ?? 55) / 100;
        const darkAlpha = (contrast * 0.62).toFixed(2);
        const lightAlpha = (contrast * 0.14).toFixed(2);
        const g1 = (gap * 0.35).toFixed(2);
        const g2 = (gap * 0.5).toFixed(2);
        const g3 = (gap * 0.8).toFixed(2);
        const g4 = Number(gap).toFixed(2);

        const grooveBg = `repeating-radial-gradient(circle at center, rgba(0, 0, 0, ${darkAlpha}) 0px, rgba(0, 0, 0, ${darkAlpha}) ${g1}px, rgba(255, 255, 255, ${lightAlpha}) ${g2}px, transparent ${g3}px, transparent ${g4}px)`;
        const baseBg = buildDiscBaseBackground(d);
        const sheenBg = buildDiscSheenBackground(d);

        return `
        .theme-vinyl-disc[data-theme-id="${theme.id}"] {
            background: ${baseBg};
        }
        .theme-vinyl-disc[data-theme-id="${theme.id}"]::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 50%;
            pointer-events: none;
            background: ${grooveBg};
            -webkit-mask-image: ${grooveMask};
            mask-image: ${grooveMask};
        }
        .theme-vinyl-disc[data-theme-id="${theme.id}"]::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 50%;
            pointer-events: none;
            background: ${sheenBg};
        }
        .theme-vinyl-disc[data-theme-id="${theme.id}"] .theme-vinyl-label {
            position: relative;
            z-index: 2;
            background: ${d.labelBg || theme.swatch || "#6361F2"};
            color: ${d.labelColor || "#ffffff"};
            box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), inset 0 0 6px rgba(0, 0, 0, 0.22);
        }
        .theme-vinyl-disc[data-theme-id="${theme.id}"] .theme-vinyl-title {
            color: ${d.labelColor || "#ffffff"};
            text-shadow: none;
        }
        `;
    }).join("\n");

    styleEl.textContent = baseSharedRule + "\n" + rules;
}

function colorToHex(raw, fallback = "#05051a") {
    if (!raw || typeof raw !== "string") return fallback;
    const probe = document.createElement("span");
    probe.style.color = "";
    probe.style.color = raw.trim();
    if (!probe.style.color) return fallback;
    probe.style.position = "fixed";
    probe.style.opacity = "0";
    probe.style.pointerEvents = "none";
    (document.body || document.documentElement).appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();

    const match = computed.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+))?\s*\)$/i);
    if (!match) return fallback;
    const alpha = match[4] === undefined ? 1 : parseFloat(match[4]);
    if (Number.isNaN(alpha) || alpha < 0.1) return fallback;

    const toHex = n => Math.max(0, Math.min(255, Math.round(parseFloat(n)))).toString(16).padStart(2, "0");
    return `#${toHex(match[1])}${toHex(match[2])}${toHex(match[3])}`;
}

function syncSiteThemeColorMeta() {
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (!metas.length) return;
    const rootStyle = getComputedStyle(document.documentElement);
    const headerVar = rootStyle.getPropertyValue("--bg-header").trim();
    const bodyVar = rootStyle.getPropertyValue("--bg-body").trim();

    const resolved =
        colorToHex(headerVar, "") ||
        colorToHex(bodyVar, "#05051a");

    metas.forEach(meta => meta.setAttribute("content", resolved));
}

window.syncSiteThemeColorMeta = syncSiteThemeColorMeta;

function applySiteTheme(themeId) {
    const chosen = SITE_THEMES.find(t => t.id === themeId) || SITE_THEMES[0];
    const root = document.documentElement;

    Object.entries(chosen.vars).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });

    const isLight = chosen.id === "white-and-black";
    root.style.setProperty("--mode-title-color", isLight ? "#111111" : (chosen.vars["--text-primary"] || "#E9E8FF"));
    root.style.setProperty("--highscore-color", isLight ? "#111111" : (chosen.vars["--text-primary"] || "#E9E8FF"));

    syncSiteThemeColorMeta();
    requestAnimationFrame(syncSiteThemeColorMeta);

    try {
        localStorage.setItem(THEME_STORAGE_KEY, chosen.id);
    } catch (_) {}
}

function initThemePopup() {
    injectVinylPressingStyles();

    const themesBtn = document.getElementById("menuThemesBtn");
    const themePopupBg = document.getElementById("themepopupbg");
    const themePopupClose = document.getElementById("themepopupclosebutton");
    const themePopupList = document.getElementById("themePopupList") || document.querySelector(".theme-popup-list");
    const popupBox = document.getElementById("themepopup");
    const header = document.querySelector(".site-header");

    if (!themePopupBg || !themePopupList) return;

    let activeCaption = popupBox?.querySelector(".theme-vinyl-active-name");
    if (!activeCaption && popupBox) {
        activeCaption = document.createElement("div");
        activeCaption.className = "theme-vinyl-active-name";
        popupBox.appendChild(activeCaption);
    }

    function getActiveThemeId() {
        try {
            return localStorage.getItem(THEME_STORAGE_KEY) || SITE_THEMES[0].id;
        } catch (_) {
            return SITE_THEMES[0].id;
        }
    }

    function closeAllMenus() {
        themePopupBg.classList.remove("open");
        themePopupBg.setAttribute("aria-hidden", "true");

        if (header) {
            header.classList.remove("is-menu-open");
        }

        const dropBackdrop = document.querySelector(".header-drop-backdrop");
        if (dropBackdrop) {
            dropBackdrop.hidden = true;
        }

        const headerActionBtn = document.getElementById("headerActionBtn");
        if (headerActionBtn) {
            headerActionBtn.setAttribute("aria-expanded", "false");
        }
    }

    const total = SITE_THEMES.length;
    const wrap = i => ((i % total) + total) % total;

    let currentIndex = Math.max(0, SITE_THEMES.findIndex(t => t.id === getActiveThemeId()));
    let selectedId = getActiveThemeId();
    let isDragging = false;
    let wasDragged = false;
    let startX = 0;
    let currentX = 0;
    let wheelLock = false;

    function selectVinylAt(idx) {
        const normalized = wrap(idx);
        const theme = SITE_THEMES[normalized];
        if (!theme) return;
        currentIndex = normalized;
        selectedId = theme.id;
        applySiteTheme(theme.id);
        renderVinyls();
    }

    themePopupList.innerHTML = "";

    const discs = SITE_THEMES.map((theme, idx) => {
        const disc = document.createElement("button");
        disc.type = "button";
        disc.className = "theme-vinyl-disc";
        disc.dataset.themeId = theme.id;
        disc.style.setProperty("--vinyl-color", theme.swatch || "#6361F2");

        const label = document.createElement("span");
        label.className = "theme-vinyl-label";

        const title = document.createElement("span");
        title.className = "theme-vinyl-title";
        title.textContent = theme.name;

        label.appendChild(title);
        disc.appendChild(label);
        themePopupList.appendChild(disc);

        disc.addEventListener("click", event => {
            event.stopPropagation();
            if (wasDragged) return;
            selectVinylAt(idx);
        });

        return disc;
    });

    function renderVinyls() {
        selectedId = getActiveThemeId();
        const left1 = wrap(currentIndex - 1);
        const left2 = wrap(currentIndex - 2);
        const right1 = wrap(currentIndex + 1);
        const right2 = wrap(currentIndex + 2);

        discs.forEach((disc, i) => {
            disc.classList.remove("is-center", "is-left-1", "is-left-2", "is-right-1", "is-right-2");
            if (i === currentIndex) disc.classList.add("is-center");
            else if (i === left1) disc.classList.add("is-left-1");
            else if (i === left2) disc.classList.add("is-left-2");
            else if (i === right1) disc.classList.add("is-right-1");
            else if (i === right2) disc.classList.add("is-right-2");

            disc.classList.toggle("active", SITE_THEMES[i].id === selectedId);
        });

        if (activeCaption) {
            activeCaption.textContent = SITE_THEMES[currentIndex]?.name || "";
        }
    }

    function stepVinyl(delta) {
        selectVinylAt(currentIndex + delta);
    }

    function openThemePopup() {
        selectedId = getActiveThemeId();
        const foundIdx = SITE_THEMES.findIndex(t => t.id === selectedId);
        if (foundIdx !== -1) currentIndex = foundIdx;

        if (header) header.classList.remove("is-menu-open");
        const dropBackdrop = document.querySelector(".header-drop-backdrop");
        if (dropBackdrop) dropBackdrop.hidden = true;
        const headerActionBtn = document.getElementById("headerActionBtn");
        if (headerActionBtn) headerActionBtn.setAttribute("aria-expanded", "false");

        themePopupBg.classList.add("open");
        themePopupBg.setAttribute("aria-hidden", "false");
        renderVinyls();
    }

    themePopupList.addEventListener("wheel", event => {
        event.preventDefault();
        if (wheelLock) return;
        const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
        if (Math.abs(delta) < 6) return;
        wheelLock = true;
        stepVinyl(delta > 0 ? 1 : -1);
        setTimeout(() => { wheelLock = false; }, 140);
    }, { passive: false });

    themePopupList.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        isDragging = true;
        wasDragged = false;
        startX = event.clientX;
        currentX = startX;
        themePopupList.classList.add("dragging");
    });

    themePopupList.addEventListener("pointermove", event => {
        if (!isDragging) return;
        currentX = event.clientX;
        const dx = currentX - startX;
        if (Math.abs(dx) > 10) wasDragged = true;
        if (wasDragged) {
            themePopupList.style.setProperty("--vinyl-drag-x", `${Math.max(-90, Math.min(90, dx))}px`);
        }
    });

    function finishDrag() {
        if (!isDragging) return;
        const dx = currentX - startX;
        const didDrag = wasDragged && Math.abs(dx) > 35;
        isDragging = false;
        themePopupList.classList.remove("dragging");
        themePopupList.style.setProperty("--vinyl-drag-x", "0px");

        if (didDrag) {
            stepVinyl(dx < 0 ? 1 : -1);
        }
        setTimeout(() => { wasDragged = false; }, 0);
    }

    themePopupList.addEventListener("pointerup", finishDrag);
    themePopupList.addEventListener("pointercancel", finishDrag);

    themesBtn?.addEventListener("click", event => {
        event.stopPropagation();
        openThemePopup();
    });

    themePopupClose?.addEventListener("click", closeAllMenus);

    themePopupBg.addEventListener("click", event => {
        if (event.target === themePopupBg) {
            closeAllMenus();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && themePopupBg.classList.contains("open")) {
            closeAllMenus();
        }
    });

    applySiteTheme(getActiveThemeId());
    renderVinyls();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        initThemePopup();
    });
} else {
    initThemePopup();
}

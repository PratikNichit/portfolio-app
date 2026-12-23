// The whole site takes its accent colour from here.
// To change it, set `activePalette` to another key.
const palettes = {
  pine: { main: "#0f6b4f", dark: "#0a4334", rgb: "15, 107, 79" },
  petrol: { main: "#0b5c73", dark: "#083a49", rgb: "11, 92, 115" },
  cobalt: { main: "#1f4fd8", dark: "#14307f", rgb: "31, 79, 216" },
  brick: { main: "#b23a22", dark: "#6e2315", rgb: "178, 58, 34" },
};

type PaletteName = keyof typeof palettes;

const activePalette: PaletteName = "pine";

// While running `npm run dev`, add ?color=cobalt (or any key above) to the URL
// to preview a palette. Ignored in production builds.
const previewPalette = import.meta.env.DEV
  ? new URLSearchParams(window.location.search).get("color")
  : null;

export const brand =
  previewPalette && previewPalette in palettes
    ? palettes[previewPalette as PaletteName]
    : palettes[activePalette];

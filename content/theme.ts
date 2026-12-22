import { Barlow_Condensed, Inter } from "next/font/google";

// Fonts: replace the two imports above and the calls below.
// Keep "latin-ext", it contains the Hungarian ő and ű.
const heading = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: "700",
  display: "swap",
  variable: "--site-font-heading",
});
const body = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--site-font-body" });

/**
 * Look of the site: a dark palette, so `primary` (headings) is light and `surface` (cards) is dark.
 * `surface` is also the text color on top of `accentStrong`.
 * After changing colors, check the contrast: normal text needs at least 4.5:1 (WCAG AA), borders of
 * buttons at least 3:1.
 */
export const theme = {
  fonts: { heading, body },
  colorScheme: "dark",
  radius: "12px",
  colors: {
    primary: "#f5f2ed",
    /** Decoration: lines, glows, illustration. */
    accent: "#f97316",
    /** Buttons and small highlighted text. */
    accentStrong: "#ff8a3d",
    accentSoft: "#2b1d13",
    background: "#0f1113",
    surface: "#191c20",
    surfaceMuted: "#14171a",
    text: "#eceae6",
    textMuted: "#a8adb4",
    line: "#2b3036",
    /** Borders of outlined buttons. */
    lineStrong: "#767e88",
    footer: "#0a0b0d",
    /** Highlight of the [HELYKITÖLTŐ: ...] texts. */
    placeholder: "#4d3b08",
  },
};

import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

/*
 * Self-hosted at build time by next/font: no request to Google from the browser.
 * The CSS variables are consumed by src/styles/tokens.css (--font-family-body, --font-family-heading).
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

/* Accent words of display titles, in italic (developer-studio direction, 20/12/2026). */
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

/* Labels, indexes and code-like details. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const fontVariables = `${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`;

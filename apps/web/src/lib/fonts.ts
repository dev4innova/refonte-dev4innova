import { Geist, Inter, JetBrains_Mono } from "next/font/google";

/*
 * Self-hosted at build time by next/font: no request to Google from the browser.
 * The CSS variables are consumed by src/styles/tokens.css (--font-family-body, --font-family-heading).
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/* Display titles: a tight, contemporary grotesque (light studio direction, doc 11). */
export const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

/* Labels, indexes and code-like details. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const fontVariables = `${inter.variable} ${geist.variable} ${jetbrainsMono.variable}`;

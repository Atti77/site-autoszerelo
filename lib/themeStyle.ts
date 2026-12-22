import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { theme } from "@/content/theme";

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** content/theme.ts as CSS variables; app/globals.css maps them to Tailwind names. */
export const themeStyle = Object.fromEntries([
  ["colorScheme", theme.colorScheme],
  ["--site-radius", theme.radius],
  ...Object.entries(theme.colors).map(([name, value]) => [`--site-${kebab(name)}`, value]),
]) as CSSProperties;

export const fontClassName = `${theme.fonts.heading.variable} ${theme.fonts.body.variable}`;

/** Browser tab icon: the initial of the brand in the theme colors. */
export const favicon = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${theme.colors.accentStrong}"/><text x="16" y="23" font-family="Arial,sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${theme.colors.surface}">${site.brand.initial}</text></svg>`,
)}`;

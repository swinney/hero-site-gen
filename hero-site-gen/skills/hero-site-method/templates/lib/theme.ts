// A "look" expressed as data. Switching themes = swapping these values onto CSS variables,
// which is why the live selector is instant (no rebuild).

export interface ThemePalette {
  paper: string;
  paperDeep: string;
  ink: string;
  inkSoft: string;
  muted: string;
  faint: string;
  line: string;
  card: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
}

export interface ThemeFonts {
  /** Google Fonts family names, loaded via next/font/google in layout.tsx. */
  display: string;
  sans: string;
  mono: string;
}

export interface Theme {
  name: string;
  rationale: string;
  palette: ThemePalette;
  fonts: ThemeFonts;
  grain: boolean;
  reveal: boolean;
  /** "slide" (animated underline on hover) | "static" | "none". */
  linkUnderline: "slide" | "static" | "none";
  /** e.g. "2px" | "8px" — base corner radius. */
  radius: string;
  /** e.g. "64rem" — max content width. */
  maxWidth: string;
}

/** Produce the CSS-variable declarations for a theme's palette, injected by ThemeStyle. */
export function themeCssVars(theme: Theme): Record<string, string> {
  const p = theme.palette;
  return {
    "--paper": p.paper,
    "--paper-deep": p.paperDeep,
    "--ink": p.ink,
    "--ink-soft": p.inkSoft,
    "--muted": p.muted,
    "--faint": p.faint,
    "--line": p.line,
    "--card": p.card,
    "--accent": p.accent,
    "--accent-deep": p.accentDeep,
    "--accent-soft": p.accentSoft,
    "--radius": theme.radius,
    "--max-width": theme.maxWidth,
  };
}

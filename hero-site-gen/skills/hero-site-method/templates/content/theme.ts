import type { Theme } from "@/lib/theme";

// The CHOSEN theme. The design selector overwrites `chosenTheme` here when the person clicks
// "Choose" (via app/api/choose-theme/route.ts). Edit by hand later if you like.
export const chosenTheme: Theme = {
  name: "Editorial Warm",
  rationale: "Senior, print-inspired: serif display, warm paper, a single terracotta accent.",
  palette: {
    paper: "#faf7f2",
    paperDeep: "#f3ede2",
    ink: "#1c1917",
    inkSoft: "#44403c",
    muted: "#78716c",
    faint: "#a8a29e",
    line: "#eae2d6",
    card: "#ffffff",
    accent: "#b45309",
    accentDeep: "#92400e",
    accentSoft: "#fbf0e4",
  },
  fonts: { display: "Fraunces", sans: "Hanken Grotesk", mono: "IBM Plex Mono" },
  grain: true,
  reveal: true,
  linkUnderline: "slide",
  radius: "2px",
  maxWidth: "64rem",
};

// Candidate themes shown in the dev-only design selector. The design-variant agents populate
// this array (default 3). Not used in production.
export const themes: Theme[] = [chosenTheme];

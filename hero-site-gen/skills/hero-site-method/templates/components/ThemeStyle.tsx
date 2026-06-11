import { themeCssVars, type Theme } from "@/lib/theme";

// Injects a theme's palette as CSS variables on a wrapper. globals.css @theme maps Tailwind
// tokens to these variables, so setting them here themes the whole tree. Server component.
export function ThemeStyle({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  const vars = themeCssVars(theme) as React.CSSProperties;
  return (
    <div style={vars} data-theme={theme.name}>
      {children}
    </div>
  );
}

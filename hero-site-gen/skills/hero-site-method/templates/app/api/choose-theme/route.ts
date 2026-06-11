// DEV-ONLY write-back route. The selector's "Choose" button POSTs the picked theme here; we
// rewrite content/theme.ts so `chosenTheme` becomes the locked default. Claude watches that file
// and continues the build. Disabled in production (returns 403) so it never ships as a write hole.
import { NextResponse } from "next/server";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import type { Theme } from "@/lib/theme";

export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "disabled in production" }, { status: 403 });
  }

  let theme: Theme;
  try {
    ({ theme } = await req.json());
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  if (!theme?.name || !theme?.palette || !theme?.fonts) {
    return NextResponse.json({ error: "missing theme fields" }, { status: 400 });
  }

  // Preserve the themes[] array; only swap the chosen default.
  const file = path.join(process.cwd(), "content", "theme.ts");
  const body = `import type { Theme } from "@/lib/theme";

// The CHOSEN theme — written by the design selector (app/api/choose-theme).
export const chosenTheme: Theme = ${JSON.stringify(theme, null, 2)};

// Candidate themes for the dev-only selector. Safe to delete once a look is locked.
export const themes: Theme[] = [chosenTheme];
`;

  try {
    await writeFile(file, body, "utf8");
  } catch (err) {
    // Don't pretend success — the selector relies on a real write.
    return NextResponse.json({ error: `write failed: ${(err as Error).message}` }, { status: 500 });
  }
  return NextResponse.json({ ok: true, chosen: theme.name });
}

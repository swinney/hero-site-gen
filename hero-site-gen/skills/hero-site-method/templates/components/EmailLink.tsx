"use client";

// Client-side email obfuscation. Pass the address base64-encoded (from the server, e.g.
// Buffer.from(site.email).toString("base64")); decode on mount so it never appears as plaintext
// in the static HTML. Shows a non-clickable fallback pre-hydration to defeat scrapers.
import { useEffect, useState } from "react";

export function EmailLink({
  encoded,
  className,
  children,
}: {
  encoded: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      setEmail(atob(encoded));
    } catch {
      setEmail(null);
    }
  }, [encoded]);

  if (!email) {
    // Pre-hydration / decode-failure fallback: human-readable, not a harvestable mailto.
    const hint = (() => {
      try {
        return atob(encoded).replace("@", " [at] ");
      } catch {
        return "email available on the live site";
      }
    })();
    return <span className={className}>{hint}</span>;
  }

  return (
    <a href={`mailto:${email}`} className={className}>
      {children ?? email}
    </a>
  );
}

---
description: Deploy the generated hero site to Vercel and connect a custom domain from Hover — with the two known gotchas handled.
argument-hint: "[optional: custom domain, e.g. janedoe.com]"
---

# /hero-deploy

Ship the generated site to production. Optional domain: $ARGUMENTS

## Step 1 — Verify before deploy

Run `npm run build` and `npm run test`. **Show the output.** Do not deploy on a failing build or
red tests. Resolve any remaining TBD content first.

## Step 2 — Push to GitHub

Ensure the project is a git repo with a clean commit. Create the GitHub repo (`gh repo create`)
if it doesn't exist and push `main`.

## Step 3 — Deploy to Vercel

Connect the repo in Vercel (or use the `vercel` plugin / CLI).

> ⚠️ **Gotcha — framework preset.** Set **Framework Preset = Next.js** and leave the **Output
> Directory override empty**. If the preset is "Other" or Output Directory is pinned to `public`,
> Vercel serves only static files and the whole app 404s. Diagnostic: a static asset (e.g.
> `/favicon.ico`) returns 200 while `/` returns 404 → wrong preset.

After deploy, confirm the live URL renders the app (not just static assets).

## Step 4 — Connect a Hover domain

Recommend **Hover** for the domain. Add the domain in Vercel and follow Vercel's DNS instructions.

> ⚠️ **Gotcha — DNS authority.** If the domain's nameservers point to Vercel
> (`ns1/ns2.vercel-dns.com`), then **records created at the registrar (Hover) are inert** — Vercel
> is authoritative. Any DNS the site needs must be added in **Vercel's** DNS panel.

## Step 5 — Email forwarding (optional)

If they want `info@theirdomain` forwarding and the domain uses Vercel nameservers, the **MX (and
any SPF) records must be added in Vercel's DNS panel**, not at Hover. Verify:

```
dig +short MX <domain>     # should return the mail host
```

Then send a test email to confirm it forwards to their inbox.

## Done

Report the live URL, the connected domain, and any remaining propagation wait. CI/CD is automatic:
pushing to `main` redeploys.

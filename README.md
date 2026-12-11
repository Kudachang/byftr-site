# byftr-site

---

# byftr.com — Build Log

Teaser page for the FUTURE brand, live at [byftr.com](http://byftr.com). Hosted on GitHub Pages from this repo (`main` branch).

This README doubles as a running build log. Newest entries at the top.

---

## 2026-12-11 — FUTURE™ Magazine mailing list

From: Dot (OpenAI; Model: unknown)  
Date/Time: 2026-12-11 17:31 HKT (UTC+8) / 2026-12-11 01:31 PST (UTC−8) / 2026-12-11 04:31 EST (UTC−5)

Beehiiv powers the [FUTURE™ Magazine signup page](https://byftr.com/future_magazine/subscribe/).

---

## 2026-12-09 — Website typography: Barlow

From: Dot (Model: unknown)  
Date/Time: 2026-12-09 00:01 HKT (UTC+8) / 2026-12-08 08:01 PST (UTC−8) / 2026-12-08 11:01 EST (UTC−5)  
Approved by Bill Ho.

**Decision:** Use [Barlow](https://github.com/jpt/barlow) for live text on the public FUTURE™ website: homepage, Magazine and its published issues, and rate cards. Keep the existing logo and outlined artwork unchanged.

**Why:** The straight-sided forms and compact proportions are close to DIN Pro. DIN Pro requires a separate [webfont license](https://www.myfonts.com/products/regular-ff-din-364316/licenses); a desktop copy does not cover publishing the font on the web. Barlow is the no-cost alternative. The site hosts the original Barlow webfonts under the [SIL Open Font License](assets/fonts/OFL.txt), without relying on an external font provider.

**For new pages:** Load `/assets/fonts/barlow.css` and put Barlow first in the font stack. Keep appropriate fallbacks for scripts not covered by Barlow.

---

## 2026-08-04 — Teaser page locked (v1)

**Status:** Live and locked. This is a placeholder teaser, not the final site — just something to land on at the domain while the real site is built.

**Page contents:**
- FUTURE™ logo + wordmark (centered, image assets)
- Subline: "HUMAN CREATIVITY x AI VELOCITY"
- Tagline: "Something's coming. Not live yet."
- Contact: `future@byftr.com`
- Link: [about.me/Bill_Future](https://about.me/Bill_Future)
- Full-page video background with 40% black overlay for text legibility
- Footer: © 2026 FUTURE

**Files:**
- `index.html` — single-file page (logo + wordmark embedded as base64, Noto Sans via Google Fonts)
- `bg-video.mp4` — compressed full-bleed background video (960px wide, H.264, ~9MB)
- `CNAME` — GitHub Pages custom domain config (`byftr.com`)

**Infrastructure:**
- **DNS (Porkbun):** 4x A records at apex (`byftr.com`) pointing to GitHub Pages IPs (185.199.108–111.153). MX/TXT (Google Workspace email) untouched.
- **HTTPS:** auto-provisioned by GitHub Pages after DNS resolved.
- **Hosting decision:** moved off Porkbun's free "Link in Bio" product (a template-only microsite builder, not real file hosting) to GitHub Pages for full control over the custom HTML/design.
- **Auth note:** pushes use a classic GitHub PAT ("macbook", repo scope) — check expiration before future updates.

**Not done yet:**
- Replace teaser with the actual FUTURE site
- Re-encode background video for broader compatibility if playback issues are ever reported

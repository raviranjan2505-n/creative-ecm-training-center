# Creative ECM Training Centre & Workshop — Website

Next.js (App Router) + TypeScript + Tailwind CSS v4, themed from the CETC visiting card
(orange serif title, blue badge, red "CETC" lettering, silver-white background).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content (no component changes needed)

- `src/data/site.ts` — phones, address, WhatsApp number, YouTube, stats, values
- `src/data/services.ts` — the 6 services from the card
- `src/data/courses.ts` — courses (add duration / fees here if you want them shown)
- `src/data/navigation.ts` — menu and footer links
- `src/app/globals.css` — colour tokens (`--navy`, `--orange`, `--red` ...)
- `src/components/ui/Logo.tsx` — the CETC badge (SVG)

## Before going live

1. Copy `.env.example` to `.env` and set `NEXT_PUBLIC_SITE_URL` to your real domain.
2. The enquiry form opens WhatsApp using `siteConfig.whatsapp` (default 918709268489) — change it if needed.
3. Stats on the home page are descriptive, not numbers; replace with real figures (students trained, years) if you like.
4. Add real photos of the workshop / students and swap the SVG illustrations if desired.

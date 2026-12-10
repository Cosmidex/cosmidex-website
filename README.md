# COSMIDEX — website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Three.js · Lenis

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/                 routes, metadata, OG image, robots, sitemap, /api/contact
  work/[slug]/       case-study pages (statically generated)
components/
  hero/              Hero + framework-free Three.js scene (scene.ts), lazy-loaded
  sections/          Intro, Services, Work, Approach, About, Contact
  layout/            Nav, Footer, Loader, SmoothScroll (Lenis)
  ui/                Button, AnchorLink, Reveal, SplitText, SectionLabel, Wordmark
  visuals/           Service glyphs, project cover art, gyroscope
lib/                 content + config (edit these to replace placeholders)
```

## Replacing placeholder content

| What | Where |
| --- | --- |
| Domain, email, social links | `lib/site.ts` |
| Services copy | `lib/services.ts` |
| Projects / case studies (currently fictional concept studies) | `lib/projects.ts` |
| Contact delivery (email provider / CRM) | `app/api/contact/route.ts` — see `TODO` |

## Notes

- `prefers-reduced-motion` disables the intro loader, smooth scrolling, the
  animated 3D loop (a single static frame is rendered) and CSS animations.
- The 3D scene pauses when off-screen or when the tab is hidden, and caps
  device pixel ratio at 1.75. A CSS orb is shown if WebGL is unavailable.
- The intro loader plays once per browser session.

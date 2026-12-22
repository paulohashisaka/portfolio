# Paulo Hashisaka — Software Engineer Portfolio

Full-stack software engineer based in Japan, building multilingual SaaS products and business applications.

<p align="center">
  <img src="./assets/portfolio-home.png" alt="Paulo Hashisaka portfolio homepage" width="900">
</p>

## Live

- **Portfolio:** https://paulohashisaka.com/
- **Résumé:** https://paulohashisaka.com/resume.html

## About

I’m a full-stack software engineer and independent business owner based in Japan since 2000. I build multilingual SaaS platforms, custom web applications, and business websites.

My background in business operations, technical education, design, and multicultural communication helps me translate real business needs into practical digital products.

- **Location:** Japan
- **Work status:** Permanent Resident — No Work Restrictions
- **Open to:** full-time roles and freelance / contract projects

## Tech Stack

- **Frontend:** React, TypeScript, JavaScript, HTML/CSS, Vite
- **Backend & Data:** Supabase, PostgreSQL, Authentication, Row Level Security (RLS), APIs
- **Product & Delivery:** UI/UX, accessibility, multilingual i18n, Git/GitHub, responsive design, WordPress
- **Also worked with:** Node.js (coursework), PHP (WordPress customization), MongoDB and Docker (hands-on use)

## Projects

### Own product

#### YOYAKU by GIGUIBI — Multi-tenant SaaS · Booking & Business Management

A multilingual, multi-tenant SaaS platform for appointment-based businesses. YOYAKU brings online booking, customer and staff management, scheduling, authentication, and business administration into one product. Built around tenant-level data isolation and database-backed booking safeguards, with ongoing improvements informed by real-world deployment.

**Tech:** React · JavaScript · Vite · Supabase · PostgreSQL / RLS · i18n · Netlify
**Live product:** https://giguibi.app/

The current YOYAKU source code is private. The public repository [agendamento-app](https://github.com/paulohashisaka/agendamento-app) contains the **previous version** of the booking app and is linked only as such.

### Commercial work

#### AZ Corporation — Commercial WordPress Website · Automotive & Export

A commercial WordPress website for a Japanese used-vehicle and auto-parts exporter. Delivered a responsive vehicle catalog, individual vehicle pages, image and listing management, SOLD status, and WhatsApp inquiry flows, enabling the client to manage inventory from a smartphone or computer.

**Tech:** WordPress · PHP (customization) · HTML · CSS · XServer · Google Search Console
**Live website:** https://azcorporation.jp/

### Personal project (real-world use)

#### iMarriage — Real-world digital invitation

A digital wedding invitation that replaces scattered messages and printed information with one mobile-first destination: RSVP, maps, schedule, gift guidance, and guest preferences, integrated through Google Forms and localStorage.

**Tech:** JavaScript · Google Forms · Maps · localStorage
**Live:** https://paulohashisaka.github.io/iMarriage/ · **Source:** https://github.com/paulohashisaka/iMarriage

### Contest project

#### Compile o Futuro — DevClub Contest Project

An interactive web experience built for a DevClub competition. It transforms a complex institutional offering into a clear, memorable user journey, using GSAP and ScrollTrigger purposefully without compromising accessibility.

**Tech:** React · JavaScript · GSAP · ScrollTrigger · CSS
**Live:** https://devclub-compile-o-futuro.vercel.app/ · **Source:** https://github.com/paulohashisaka/devclub-compile-o-futuro

### Concept projects

| Project | Description | Live | Source |
| --- | --- | --- | --- |
| SellCar | Bilingual (PT · JP) automotive landing page | [Live](https://paulohashisaka.github.io/sellcar-landing-page/) | [GitHub](https://github.com/paulohashisaka/sellcar-landing-page) |
| Bella Moda | Boutique landing page | [Live](https://paulohashisaka.github.io/loja-roupa/) | [GitHub](https://github.com/paulohashisaka/loja-roupa) |
| Auto Center Premium | Repair-shop landing page | [Live](https://paulohashisaka.github.io/oficina-mecanica/) | [GitHub](https://github.com/paulohashisaka/oficina-mecanica) |

## Running Locally

```bash
git clone https://github.com/paulohashisaka/portfolio.git
cd portfolio
npm ci
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

`npm run build` runs the Vite client build, a small SSR build of `src/entry-server.jsx`, and `scripts/prerender.mjs`, which writes the rendered markup into `dist/index.html`. The page is therefore readable and indexable before JavaScript loads; the client then hydrates it. No extra dependencies are required.

### Project structure

- `src/App.jsx` — page content and project data (numbering is derived from the data order)
- `src/main.jsx` — client entry (hydrates the prerendered markup)
- `src/entry-server.jsx`, `scripts/prerender.mjs` — build-time prerender
- `public/resume.html` — standalone résumé (print / A4 PDF ready)
- `public/robots.txt`, `public/sitemap.xml` — SEO files

## Contact

**Paulo Hashisaka**
Full-stack software engineer based in Japan

- Portfolio: https://paulohashisaka.com/
- Email: hello@paulohashisaka.com
- GitHub: https://github.com/paulohashisaka
- LinkedIn: https://www.linkedin.com/in/paulohashisaka/

## License

This portfolio and its visual design are personal work by Paulo Hashisaka.

Please do not reproduce, redistribute, or present the design as your own.

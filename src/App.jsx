import React, { useEffect, useState } from 'react'
import LiquidTrail from './LiquidTrail'

/*
 * Project data. Order defines numbering: featured projects first, then the rest.
 * `kind` separates commercial work, own product, real personal use and concept/study builds.
 * `links` is a list so a project can have only a live link (client work) or a clearly
 * labelled extra link (e.g. previous-version source).
 */
const projectData = [
  {
    id: 'yoyaku', featured: true, variant: 'yoyaku', kind: 'Own SaaS product',
    title: 'YOYAKU by GIGUIBI', eyebrow: 'Multi-tenant SaaS · Booking & Business Management',
    description: 'A multilingual, multi-tenant SaaS platform for appointment-based businesses. YOYAKU brings online booking, customer and staff management, scheduling, authentication, and business administration into one product. Built around tenant-level data isolation and database-backed booking safeguards, with ongoing improvements informed by real-world deployment.',
    tech: ['React', 'JavaScript', 'Vite', 'Supabase', 'PostgreSQL / RLS', 'i18n', 'Netlify'],
    thumbnail: '/project-yoyaku.webp', width: 1600, height: 1000,
    alt: 'YOYAKU by GIGUIBI landing page in English, showing the headline “More than appointments. A better way to run your business.” beside a laptop and phone displaying a demonstration business schedule',
    live: 'https://giguibi.app/',
    links: [
      { label: 'Live product', href: 'https://giguibi.app/', primary: true },
      { label: 'Previous version source', href: 'https://github.com/paulohashisaka/agendamento-app' },
    ],
  },
  {
    id: 'az', featured: true, variant: 'az', kind: 'Client work',
    title: 'AZ Corporation', eyebrow: 'Commercial WordPress Website · Automotive & Export',
    description: 'A commercial WordPress website for a Japanese used-vehicle and auto-parts exporter. Delivered a responsive vehicle catalog, individual vehicle pages, image and listing management, SOLD status, and WhatsApp inquiry flows, enabling the client to manage inventory from a smartphone or computer.',
    tech: ['WordPress', 'PHP (customization)', 'HTML', 'CSS', 'XServer', 'Google Search Console'],
    thumbnail: '/project-az.webp', width: 1600, height: 900,
    alt: 'AZ Corporation homepage with the headline “Japanese vehicles for the global market” over a row of cars, with View vehicles and Contact us buttons',
    live: 'https://azcorporation.jp/',
    links: [{ label: 'Live website', href: 'https://azcorporation.jp/', primary: true }],
  },
  {
    id: 'compile', featured: true, variant: 'compile', kind: 'DevClub Contest Project',
    title: 'Compile o Futuro', eyebrow: 'Interactive web experience · DevClub',
    description: 'Transforms a complex institutional offering into a clear, memorable user journey. Built as a responsive React experience, with GSAP and ScrollTrigger used purposefully to connect learning, community, career, and publishing without compromising accessibility.',
    tech: ['React', 'JavaScript', 'GSAP', 'ScrollTrigger', 'CSS'],
    thumbnail: '/project-compile.jpg', width: 1280, height: 720,
    alt: 'Compile o Futuro website preview',
    live: 'https://devclub-compile-o-futuro.vercel.app/',
    links: [
      { label: 'Live demo', href: 'https://devclub-compile-o-futuro.vercel.app/', primary: true },
      { label: 'Source', href: 'https://github.com/paulohashisaka/devclub-compile-o-futuro' },
    ],
  },
  {
    id: 'imarriage', variant: 'marriage', kind: 'Personal · real event',
    title: 'iMarriage', eyebrow: 'Real-world digital invitation',
    description: 'A real digital wedding product that replaces scattered messages and printed information with one mobile-first destination. RSVP, maps, schedule, gift guidance, and guest preferences are integrated through Google Forms and localStorage for a simple, reliable experience.',
    tech: ['JavaScript', 'Google Forms', 'Maps', 'localStorage'],
    thumbnail: '/project-imarriage.jpg', width: 1280, height: 720,
    alt: 'iMarriage digital invitation preview',
    live: 'https://paulohashisaka.github.io/iMarriage/',
    links: [
      { label: 'Live demo', href: 'https://paulohashisaka.github.io/iMarriage/', primary: true },
      { label: 'Source', href: 'https://github.com/paulohashisaka/iMarriage' },
    ],
  },
  {
    id: 'sellcar', variant: 'sellcar', kind: 'Concept project',
    title: 'SellCar', eyebrow: 'Bilingual automotive landing page',
    description: 'Solves the communication gap for a car sales service serving Portuguese- and Japanese-speaking customers. The responsive page explains the buying journey, pricing, benefits, and FAQs while preserving each visitor’s language preference.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'PT · JP', 'localStorage'],
    thumbnail: '/project-sellcar.jpg', width: 1280, height: 720,
    alt: 'SellCar landing page preview',
    live: 'https://paulohashisaka.github.io/sellcar-landing-page/',
    links: [
      { label: 'Live demo', href: 'https://paulohashisaka.github.io/sellcar-landing-page/', primary: true },
      { label: 'Source', href: 'https://github.com/paulohashisaka/sellcar-landing-page' },
    ],
  },
  {
    id: 'bella-moda', variant: 'fashion', kind: 'Concept project',
    title: 'Bella Moda', eyebrow: 'Boutique landing page · Retail',
    description: 'Solves the need for a small boutique to present its collections and build credibility online. The page brings together brand positioning, categories, testimonials, FAQs, gallery, and contact information in a polished storefront experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Accessible UI'],
    thumbnail: '/project-bella-moda.webp', width: 1600, height: 1200,
    alt: 'Bella Moda boutique landing page hero with the headline “Elegância e estilo em cada peça” beside a model with long wavy hair',
    live: 'https://paulohashisaka.github.io/loja-roupa/',
    links: [
      { label: 'Live demo', href: 'https://paulohashisaka.github.io/loja-roupa/', primary: true },
      { label: 'Source', href: 'https://github.com/paulohashisaka/loja-roupa' },
    ],
  },
  {
    id: 'auto-center', variant: 'garage', kind: 'Concept project',
    title: 'Auto Center Premium', eyebrow: 'Service business landing page',
    description: 'Solves the trust and information gap between a repair shop and potential customers. Services, workshop structure, testimonials, FAQs, guarantees, and contact options are organized into a clear conversion-focused experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    thumbnail: '/project-garage.jpg', width: 1280, height: 720,
    alt: 'Auto Center Premium repair shop landing page preview',
    live: 'https://paulohashisaka.github.io/oficina-mecanica/',
    links: [
      { label: 'Live demo', href: 'https://paulohashisaka.github.io/oficina-mecanica/', primary: true },
      { label: 'Source', href: 'https://github.com/paulohashisaka/oficina-mecanica' },
    ],
  },
]

// Featured first, then the rest; numbers derived from the final order (no hardcoded indexes).
export const projects = [...projectData.filter(p => p.featured), ...projectData.filter(p => !p.featured)]
  .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }))
const featuredProjects = projects.filter(p => p.featured)
const otherProjects = projects.filter(p => !p.featured)

const capabilities = [
  ['Frontend', 'React · TypeScript · JavaScript · HTML/CSS · Vite'],
  ['Backend & Data', 'Supabase · PostgreSQL · Authentication · RLS · APIs'],
  ['Product & Delivery', 'UI/UX · Accessibility · Multilingual i18n · Git/GitHub · Responsive design · WordPress'],
  ['Also worked with', 'Node.js (coursework) · PHP (WordPress customization) · MongoDB · Docker (hands-on use)'],
]

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>
const displayUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function ArrowUpRight({ className = '' }) {
  return <svg className={`icon-arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M4 12 12 4M5 4h7v7" /></svg>
}

function ArrowDownRight({ className = '' }) {
  return <svg className={`icon-arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="m4 4 8 8M12 5v7H5" /></svg>
}

function ArrowDown({ className = '' }) {
  return <svg className={`icon-arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
}

function ShotFrame({ project, caption }) {
  return <>
    <div className="shot-frame" aria-hidden="true"><span></span><span></span><span></span><b>{displayUrl(project.live)}</b></div>
    <div className="shot-caption" aria-hidden="true"><span>{project.number}</span><span>{caption}</span></div>
  </>
}

function ProjectVisual({ project }) {
  if (project.variant === 'yoyaku') return <div className="project-canvas project-shot shot-yoyaku">
    <div className="yoyaku-showcase-copy"><span>FLAGSHIP · OWN SAAS PRODUCT</span><strong>Booking meets operations.</strong><div><b>MULTI-TENANT</b><b>MULTILINGUAL</b><b>RLS PROTECTED</b></div></div>
    <div className="yoyaku-device"><img src={project.thumbnail} width={project.width} height={project.height} alt={project.alt} loading="lazy" decoding="async" /></div>
    <ShotFrame project={project} caption="LIVE PRODUCT" />
  </div>
  return <div className={`project-canvas project-shot shot-${project.variant}`}>
    <img src={project.thumbnail} width={project.width} height={project.height} alt={project.alt} loading="lazy" decoding="async" />
    <ShotFrame project={project} caption={project.kind.toUpperCase()} />
  </div>
}

function Project({ project, compact = false }) {
  return <article className={`project project-${project.variant} ${project.variant === 'yoyaku' ? 'project-feature' : ''} ${compact ? 'project-compact' : ''} reveal`}>
    <ProjectVisual project={project} />
    <div className="project-meta">
      <span>{project.number}</span>
      <div><p>{project.eyebrow}</p><h3>{project.title}</h3></div>
      <div className="project-links">{project.links.map(link => <a key={link.href} className={link.primary ? 'is-primary' : undefined} href={link.href} {...EXTERNAL}>{link.label}<span className="sr-only">: {project.title}</span><NewTab /> <ArrowUpRight /></a>)}</div>
    </div>
    <div className="project-detail"><p><span className="project-kind">{project.kind}</span>{project.description}</p><ul aria-label={`${project.title} technologies`}>{project.tech.map(item => <li key={item}>{item}</li>)}</ul></div>
  </article>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => { if (event.key === 'Escape') { setOpen(false); document.querySelector('.menu-toggle')?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const closeMenu = () => setOpen(false)
  const year = new Date().getFullYear()
  return <>
    <a className="skip-link" href="#top">Skip to content</a>
    <LiquidTrail />
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <a className="brand" href="#top" aria-label="Paulo Hashisaka home">Paulo Hashisaka</a>
      <nav className={open ? 'nav-pill open' : 'nav-pill'} id="main-navigation" aria-label="Main navigation">
        <a onClick={closeMenu} href="#about">About</a><a onClick={closeMenu} href="#work">Work</a><a onClick={closeMenu} href="#capabilities">Stack</a><a onClick={closeMenu} href="#contact">Contact</a>
      </nav>
      <div className="header-meta"><span className="availability-dot" aria-hidden="true"></span> Open to software engineering opportunities</div>
      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}><span></span><span></span></button>
    </header>

    <main id="top" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-kicker"><span>FULL-STACK SOFTWARE ENGINEER</span><span>BASED IN JAPAN / <span lang="ja">日本</span></span></div>
        <h1 id="hero-title"><span className="sr-only">Paulo Hashisaka — </span><span>SOFTWARE</span><span className="hero-line-two">ENGINEER</span></h1>
        <div className="hero-card"><img src="/ph-portrait.jpg" width="500" height="500" alt="Portrait of Paulo Hashisaka" decoding="async" fetchPriority="high" /><div className="card-grid" aria-hidden="true"></div><span className="card-jp" aria-hidden="true">開発</span><strong>PH / JAPAN</strong><small>BUILDING DIGITAL<br />PRODUCTS</small><i aria-hidden="true"></i></div>
        <div className="hero-stamp" aria-hidden="true"><span>PAULO<br />HASHISAKA</span><b>日</b></div>
        <p className="hero-intro">Full-stack software engineer based in Japan, building multilingual SaaS products and business applications.</p>
        <a className="hero-scroll" href="#about">SCROLL TO EXPLORE <ArrowDown /></a><div className="hero-year" aria-hidden="true" suppressHydrationWarning>©{year}</div>
      </section>

      <section className="about section-shell reveal" id="about" aria-labelledby="about-title">
        <div className="section-index">01 / ABOUT</div>
        <div className="about-heading"><h2 id="about-title">Hey! I’m Paulo.</h2><div className="mini-seal" aria-hidden="true">PH<br /><span>日本</span></div></div>
        <div className="about-grid">
          <p className="about-lead">An engineer with a wider view of how people, products, and businesses move.</p>
          <div className="about-copy"><p>I’m a full-stack software engineer and independent business owner based in Japan since 2000. I build multilingual SaaS platforms, custom web applications, and business websites.</p><p>My background in business operations, technical education, design, and multicultural communication helps me translate real business needs into practical digital products.</p><div className="about-links"><a className="inline-link" href="#work">See selected work <ArrowDownRight /></a><a className="inline-link" href="/resume.html" {...EXTERNAL}>View résumé<NewTab /> <ArrowUpRight /></a></div></div>
        </div>
        <dl className="about-facts"><div><dt>LOCATION</dt><dd>Japan</dd></div><div><dt>LANGUAGE</dt><dd>Japanese — Advanced Professional Proficiency</dd></div><div><dt>WORK STATUS</dt><dd>Permanent Resident — No Work Restrictions</dd></div><div><dt>AVAILABILITY</dt><dd>Full-time · Freelance / contract</dd></div></dl>
      </section>

      <section className="manifesto reveal" aria-label="Working philosophy">
        <div className="manifesto-line"><span>FROM</span><b>IDEA</b><span>TO</span></div><div className="manifesto-line offset"><b>LAUNCH.</b><span>BUILT WITH</span></div><div className="manifesto-line"><span>CLARITY,</span><b>CARE</b><span>AND</span></div><div className="manifesto-line offset"><b>INTENT.</b></div>
      </section>

      <section className="capabilities section-shell reveal" id="capabilities" aria-labelledby="capabilities-title">
        <div className="section-index">02 / CAPABILITIES</div>
        <div className="capabilities-head"><h2 id="capabilities-title">What I bring.</h2><p>From interface to data layer, I think about the whole experience—not just the pixels or the code behind them.</p></div>
        <div className="capability-list">{capabilities.map(([title, detail], index) => <div className="capability-row" key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{detail}</p><span className="capability-arrow" aria-hidden="true"><ArrowUpRight /></span></div>)}</div>
      </section>

      <section className="work section-shell" id="work" aria-labelledby="work-title">
        <div className="section-index reveal">03 / FEATURED WORK</div>
        <div className="work-head reveal"><h2 id="work-title">Featured work</h2><p>A SaaS product I build and operate, a commercial website delivered for a client, and an interactive experience built for a DevClub contest—each approached as a complete product.</p></div>
        <div className="project-list">{featuredProjects.map(project => <Project key={project.id} project={project} />)}</div>
        <div className="other-work reveal"><div className="section-index">OTHER WORK</div><div className="other-work-head"><h3>More projects</h3><p>A personal project used at a real event, plus concept builds across commerce, automotive services, and bilingual experiences.</p></div></div>
        <div className="other-project-list">{otherProjects.map(project => <Project key={project.id} project={project} compact />)}</div>
      </section>

      <section className="background reveal" aria-labelledby="perspective-title">
        <div className="background-label">04 / PERSPECTIVE</div><h2 id="perspective-title">More than<br />a line of code.</h2>
        <p>Before focusing on software, I spent years in business operations, sales management, technical training, and creative work in Japan. That taught me to listen before solving, communicate across cultures, and take ownership from first conversation to final delivery.</p>
        <ul className="background-roles" aria-label="Professional background"><li>BUSINESS OPERATIONS</li><li>SALES MANAGEMENT</li><li>TECHNICAL TRAINING</li><li>DESIGN & BRANDING</li><li>INTERPRETATION</li><li>ENTREPRENEURSHIP</li></ul><div className="background-monogram" aria-hidden="true">PH</div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-top"><span>05 / CONTACT</span><span>TOKYO TIME — JST</span></div>
        <h2 id="contact-title">LET’S BUILD<br /><i>SOMETHING</i><br />THAT MATTERS.</h2>
        <div className="contact-action"><p>Open to full-time roles and freelance or contract projects. Have a product, an opportunity, or simply want to talk about software?</p><a href="mailto:hello@paulohashisaka.com">START A CONVERSATION <ArrowUpRight /></a></div>
        <footer><a href="#top">Paulo Hashisaka</a><div><a href="mailto:hello@paulohashisaka.com">EMAIL <ArrowUpRight /></a><a href="https://github.com/paulohashisaka" {...EXTERNAL}>GITHUB<NewTab /> <ArrowUpRight /></a><a href="https://www.linkedin.com/in/paulohashisaka/" {...EXTERNAL}>LINKEDIN<NewTab /> <ArrowUpRight /></a><a href="/resume.html" {...EXTERNAL}>RÉSUMÉ<NewTab /> <ArrowUpRight /></a></div><span suppressHydrationWarning>© {year}</span></footer>
      </section>
    </main>
  </>
}

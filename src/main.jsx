import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import LiquidTrail from './LiquidTrail'
import './styles.css'
import './projects.css'

const projects = [
  {
    number: '01', title: 'Scheduling App', eyebrow: 'Full-stack product · Service operations',
    description: 'A bilingual scheduling platform that centralizes customer booking, availability, authentication, and administrative workflows. Built with React, Supabase, PostgreSQL, and Row Level Security, including database-level protection against double booking.',
    tech: ['React', 'Vite', 'Supabase', 'PostgreSQL / RLS', 'PT · JP i18n'], variant: 'booking', feature: true,
    live: 'https://agendamento-app-giguibi.netlify.app/', repo: 'https://github.com/paulohashisaka/agendamento-app', thumbnail: '/project-scheduling.jpg',
  },
  {
    number: '02', title: 'Compile o Futuro', eyebrow: 'Interactive web experience · DevClub',
    description: 'Transforms a complex institutional offering into a clear, memorable user journey. Built as a responsive React experience, with GSAP and ScrollTrigger used purposefully to connect learning, community, career, and publishing without compromising accessibility.',
    tech: ['React', 'JavaScript', 'GSAP', 'ScrollTrigger', 'CSS'], variant: 'compile',
    live: 'https://devclub-compile-o-futuro.vercel.app/', repo: 'https://github.com/paulohashisaka/devclub-compile-o-futuro', thumbnail: '/project-compile.jpg',
  },
  {
    number: '03', title: 'iMarriage', eyebrow: 'Real-world digital invitation',
    description: 'A real digital wedding product that replaces scattered messages and printed information with one mobile-first destination. RSVP, maps, schedule, gift guidance, and guest preferences are integrated through Google Forms and localStorage for a simple, reliable experience.',
    tech: ['JavaScript', 'Google Forms', 'Maps', 'localStorage'], variant: 'marriage',
    live: 'https://paulohashisaka.github.io/iMarriage/', repo: 'https://github.com/paulohashisaka/iMarriage', thumbnail: '/project-imarriage.jpg',
  },
  {
    number: '05', title: 'Bella Moda', eyebrow: 'Boutique landing page · Retail',
    description: 'Solves the need for a small boutique to present its collections and build credibility online. The page brings together brand positioning, categories, testimonials, FAQs, gallery, and contact information in a polished storefront experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Accessible UI'], variant: 'fashion',
    live: 'https://paulohashisaka.github.io/loja-roupa/', repo: 'https://github.com/paulohashisaka/loja-roupa', thumbnail: '/project-fashion.jpg',
  },
  {
    number: '04', title: 'SellCar', eyebrow: 'Bilingual automotive landing page',
    description: 'Solves the communication gap for a car sales service serving Portuguese- and Japanese-speaking customers. The responsive page explains the buying journey, pricing, benefits, and FAQs while preserving each visitor’s language preference.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'PT · JP', 'localStorage'], variant: 'sellcar',
    live: 'https://paulohashisaka.github.io/sellcar-landing-page/', repo: 'https://github.com/paulohashisaka/sellcar-landing-page', thumbnail: '/project-sellcar.jpg',
  },
  {
    number: '06', title: 'Auto Center Premium', eyebrow: 'Service business landing page',
    description: 'Solves the trust and information gap between a repair shop and potential customers. Services, workshop structure, testimonials, FAQs, guarantees, and contact options are organized into a clear conversion-focused experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'], variant: 'garage',
    live: 'https://paulohashisaka.github.io/oficina-mecanica/', repo: 'https://github.com/paulohashisaka/oficina-mecanica', thumbnail: '/project-garage.jpg',
  },
]

const capabilities = [
  ['Frontend Development', 'React · JavaScript · CSS · Responsive UI'],
  ['Backend & Data', 'Supabase · PostgreSQL · Authentication · APIs · RLS'],
  ['Product Engineering', 'Accessibility · i18n · Performance · UX Thinking'],
]

function ArrowUpRight({ className = '' }) {
  return <svg className={`icon-arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M4 12 12 4M5 4h7v7" /></svg>
}

function ArrowDownRight({ className = '' }) {
  return <svg className={`icon-arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="m4 4 8 8M12 5v7H5" /></svg>
}

function ArrowDown({ className = '' }) {
  return <svg className={`icon-arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
}

function ProjectVisual({ project }) {
  if (project.variant === 'booking') return <div className="project-canvas project-shot shot-booking">
    <div className="booking-showcase-copy"><span>FLAGSHIP FULL-STACK PRODUCT</span><strong>Booking meets operations.</strong><div><b>PT / JP</b><b>RLS PROTECTED</b><b>ADMIN WORKFLOWS</b></div></div>
    <div className="booking-device"><img src={project.thumbnail} alt={`${project.title} bilingual booking interface`} loading="lazy" decoding="async" /></div>
    <div className="shot-frame" aria-hidden="true"><span></span><span></span><span></span><b>{project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')}</b></div>
    <div className="shot-caption" aria-hidden="true"><span>{project.number}</span><span>LIVE PRODUCT</span></div>
  </div>
  return <div className={`project-canvas project-shot shot-${project.variant}`}>
    <img src={project.thumbnail} alt={`${project.title} website preview`} loading="lazy" decoding="async" />
    <div className="shot-frame" aria-hidden="true"><span></span><span></span><span></span><b>{project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')}</b></div>
    <div className="shot-caption" aria-hidden="true"><span>{project.number}</span><span>LIVE PROJECT</span></div>
  </div>
}

function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])
  const closeMenu = () => setOpen(false)
  const featuredProjects = projects.slice(0, 3)
  const otherProjects = [projects[4], projects[3], projects[5]]
  const renderProject = (project, compact = false) => <article className={`project project-${project.variant} ${project.feature ? 'project-feature' : ''} ${compact ? 'project-compact' : ''} reveal`} key={project.number}>
    <ProjectVisual project={project} />
    <div className="project-meta"><span>{project.number}</span><div><p>{project.eyebrow}</p><h3>{project.title}</h3></div><div className="project-links"><a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>Live demo <ArrowUpRight /></a><a href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} source code`}>Source <ArrowUpRight /></a></div></div>
    <div className="project-detail"><p>{project.description}</p><div>{project.tech.map(item => <span key={item}>{item}</span>)}</div></div>
  </article>
  return <>
    <LiquidTrail />
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <a className="brand" href="#top" aria-label="Paulo Hashisaka home">Paulo Hashisaka</a>
      <nav className={open ? 'nav-pill open' : 'nav-pill'} id="main-navigation" aria-label="Main navigation">
        <a onClick={closeMenu} href="#about">About</a><a onClick={closeMenu} href="#work">Work</a><a onClick={closeMenu} href="#capabilities">Stack</a><a onClick={closeMenu} href="#contact">Contact</a>
      </nav>
      <div className="header-meta"><span className="availability-dot"></span> Open to software engineering opportunities</div>
      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label="Toggle navigation"><span></span><span></span></button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-kicker"><span>SOFTWARE ENGINEER</span><span>BASED IN JAPAN / 日本</span></div>
        <h1><span>SOFTWARE</span><span className="hero-line-two">ENGINEER</span></h1>
        <div className="hero-card"><img src="/ph-portrait.jpg" alt="Portrait of Paulo Hashisaka" decoding="async" fetchPriority="high" /><div className="card-grid" aria-hidden="true"></div><span className="card-jp">開発</span><strong>PH / JAPAN</strong><small>BUILDING DIGITAL<br />PRODUCTS</small><i aria-hidden="true"></i></div>
        <div className="hero-stamp" aria-hidden="true"><span>PAULO<br />HASHISAKA</span><b>日</b></div>
        <p className="hero-intro">I build thoughtful digital products where clear design meets reliable engineering.</p>
        <a className="hero-scroll" href="#about">SCROLL TO EXPLORE <ArrowDown /></a><div className="hero-year">©{new Date().getFullYear()}</div>
      </section>

      <section className="about section-shell reveal" id="about">
        <div className="section-index">01 / ABOUT</div>
        <div className="about-heading"><h2>Hey! I’m Paulo.</h2><div className="mini-seal">PH<br /><span>日本</span></div></div>
        <div className="about-grid">
          <p className="about-lead">An engineer with a wider view of how people, products, and businesses move.</p>
          <div className="about-copy"><p>I’m a Software Engineer based in Japan, focused on turning real needs into clear, useful, and carefully built digital products.</p><p>My background in leadership, recruiting, training, interpretation, and entrepreneurship makes me a stronger communicator and a more product-minded engineer. Today, software is the craft I use to bring those skills together.</p><div className="about-links"><a className="inline-link" href="#work">See selected work <ArrowDownRight /></a><a className="inline-link" href="/resume.html" target="_blank">View résumé <ArrowUpRight /></a></div></div>
        </div>
        <div className="about-facts"><div><span>LOCATION</span><b>Japan</b></div><div><span>LANGUAGE</span><b>Japanese — Advanced Professional Proficiency</b></div><div><span>WORK STATUS</span><b>Permanent Resident — No Work Restrictions</b></div></div>
      </section>

      <section className="manifesto reveal" aria-label="Working philosophy">
        <div className="manifesto-line"><span>FROM</span><b>IDEA</b><span>TO</span></div><div className="manifesto-line offset"><b>LAUNCH.</b><span>BUILT WITH</span></div><div className="manifesto-line"><span>CLARITY,</span><b>CARE</b><span>AND</span></div><div className="manifesto-line offset"><b>INTENT.</b></div>
      </section>

      <section className="capabilities section-shell reveal" id="capabilities">
        <div className="section-index">02 / CAPABILITIES</div>
        <div className="capabilities-head"><h2>What I bring.</h2><p>From interface to data layer, I think about the whole experience—not just the pixels or the code behind them.</p></div>
        <div className="capability-list">{capabilities.map(([title, detail], index) => <div className="capability-row" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{detail}</p><span className="capability-arrow" aria-hidden="true"><ArrowUpRight /></span></div>)}</div>
      </section>

      <section className="work section-shell" id="work">
        <div className="section-index reveal">03 / FEATURED WORK</div>
        <div className="work-head reveal"><h2>Featured work</h2><p>Selected products that show how I approach real problems, engineering decisions, and the complete user experience.</p></div>
        <div className="project-list">{featuredProjects.map(project => renderProject(project))}</div>
        <div className="other-work reveal"><div className="section-index">OTHER WORK</div><div className="other-work-head"><h3>More projects</h3><p>Focused builds across commerce, automotive services, and bilingual experiences.</p></div></div>
        <div className="other-project-list">{otherProjects.map(project => renderProject(project, true))}</div>
      </section>

      <section className="background reveal">
        <div className="background-label">04 / PERSPECTIVE</div><h2>More than<br />a line of code.</h2>
        <p>Experience taught me to listen before solving, communicate across cultures, and take ownership from first conversation to final delivery.</p>
        <div className="background-roles"><span>LEADERSHIP</span><span>RECRUITING</span><span>TRAINING</span><span>INTERPRETATION</span><span>ENTREPRENEURSHIP</span></div><div className="background-monogram">PH</div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-top"><span>05 / CONTACT</span><span>TOKYO TIME — JST</span></div>
        <h2>LET’S BUILD<br /><i>SOMETHING</i><br />THAT MATTERS.</h2>
        <div className="contact-action"><p>Have a project, an opportunity, or simply want to talk about software?</p><a href="mailto:paulohashisaka@hotmail.com">START A CONVERSATION <ArrowUpRight /></a></div>
        <footer><a href="#top">Paulo Hashisaka</a><div><a href="mailto:paulohashisaka@hotmail.com">EMAIL <ArrowUpRight /></a><a href="https://github.com/paulohashisaka" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight /></a><a href="https://www.linkedin.com/in/paulohashisaka/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight /></a><a href="/resume.html" target="_blank">RÉSUMÉ <ArrowUpRight /></a></div><span>© {new Date().getFullYear()}</span></footer>
      </section>
    </main>
  </>
}

createRoot(document.getElementById('root')).render(<App />)

'use client'

import { useState } from 'react'

const services = [
  { number: '01', title: 'Wealth management', copy: 'A clear, considered view of your capital — across generations, geographies and seasons.', icon: '◒' },
  { number: '02', title: 'Tailored lending', copy: 'Flexible credit shaped around the way you live, invest and build — not an off-the-shelf model.', icon: '↗' },
  { number: '03', title: 'Investment strategy', copy: 'Conviction-led portfolios built for resilience, opportunity and the long view.', icon: '⌁' },
  { number: '04', title: 'Family office', copy: 'A discreet operating partner for the complexity behind a lasting family legacy.', icon: '◇' },
]

function Arrow({ dark = false }: { dark?: boolean }) {
  return <span className={dark ? 'arrow arrow-dark' : 'arrow'} aria-hidden="true">↗</span>
}

export default function Home() {
  const [portalOpen, setPortalOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Conglomerate Bank home">
          <span className="mark"><i /><i /><i /></span>
          <span>CONGLOMERATE BANK</span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>What we do</a>
          <a href="/insights" onClick={() => setMenuOpen(false)}>Insights</a>
          <a href="/dashboard" onClick={() => setMenuOpen(false)}>Client dashboard</a>
          <a className="mobile-consult" href="/contact" onClick={() => setMenuOpen(false)}>Start a conversation <Arrow /></a>
        </nav>
        <div className="header-actions">
          <button className="portal-link" onClick={() => setPortalOpen(true)}>Client portal <span className="portal-dot" /></button>
          <a className="header-cta" href="/contact">Start a conversation <Arrow /></a>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Private banking, considered differently</p>
          <h1>For the<br /><em>ambitions</em><br />worth protecting.</h1>
          <p className="hero-intro">We help remarkable people make thoughtful decisions with their wealth — today, tomorrow and for the generations that follow.</p>
          <a className="button button-gold" href="#contact">Explore a relationship <Arrow dark /></a>
        </div>
        <div className="hero-aside">
          <div className="vertical-label">EST. 1987 <span /> GLOBAL PRIVATE BANKING</div>
          <div className="hero-stat"><span>Our perspective</span><strong>Long-term thinking<br />is a daily practice.</strong></div>
        </div>
        <div className="hero-footer"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <section className="statement" id="approach">
        <div className="section-kicker">01 / The Conglomerate difference</div>
        <div className="statement-content">
          <h2>Wealth is personal.<br /><em>So is our advice.</em></h2>
          <div className="statement-copy"><p>Our clients come to us with lives that refuse to fit into a template. Founders, stewards, patrons and families with a sense of what comes next.</p><p>We bring the clarity, access and perspective to help them move forward with intention. Quietly. Precisely. Together.</p><a className="text-link" href="#perspective">Why clients choose Conglomerate Bank <Arrow /></a></div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-kicker">02 / What we do</div>
        <div className="services-heading"><h2>Everything in view.<br /><em>Nothing overlooked.</em></h2><p>Private banking that sees the whole picture, with the specialist depth to make every part of it stronger.</p></div>
        <div className="service-list">
          {services.map((service) => <a className="service-row" href="#contact" key={service.number}><span className="service-number">{service.number}</span><span className="service-icon">{service.icon}</span><span className="service-title">{service.title}</span><span className="service-copy">{service.copy}</span><Arrow /></a>)}
        </div>
      </section>

      <section className="perspective" id="perspective">
        <div className="perspective-visual"><div className="visual-ring ring-a" /><div className="visual-ring ring-b" /><div className="visual-orbit"><span>CONGLOMERATE BANK / 1987—2024</span></div><div className="visual-caption">The long view is<br /><em>always in season.</em></div></div>
        <div className="perspective-copy"><div className="section-kicker">03 / Our perspective</div><h2>Good advice<br /><em>stays with you.</em></h2><p>Markets move. Priorities evolve. The decisions that matter most are rarely made in a single moment.</p><p>That is why our relationships are built to last — grounded in trust, sharpened by insight and measured in decades, not quarters.</p><a className="button button-outline" href="#contact">Meet your future team <Arrow dark /></a></div>
      </section>

      <section className="contact" id="contact"><div className="contact-inner"><div><div className="section-kicker">04 / Begin a conversation</div><h2>Let&apos;s make a<br /><em>considered start.</em></h2></div><div className="contact-action"><p>Tell us a little about what matters to you. We&apos;ll be in touch within two business days.</p><a className="button button-gold" href="mailto:hello@conglomeratebank.com">Get in touch <Arrow dark /></a><span className="contact-note">Private and confidential, always.</span></div></div></section>

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="mark"><i /><i /><i /></span><span>CONGLOMERATE BANK</span></a><span className="footer-tag">A private bank for the long view.</span><div className="footer-meta"><span>© 2024 Conglomerate Bank N.A.</span><a href="#top">Legal</a><a href="#top">Privacy</a><a href="#top">Accessibility</a></div></footer>

      {portalOpen && <div className="modal-backdrop" role="presentation" onClick={() => setPortalOpen(false)}><div className="portal-modal" role="dialog" aria-modal="true" aria-labelledby="portal-title" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setPortalOpen(false)} aria-label="Close">×</button><span className="modal-overline">CONGLOMERATE BANK CLIENT PORTAL</span><h2 id="portal-title">Welcome back.</h2><p>Sign in to access your portfolio, insights and secure messages.</p><label>Email address<input type="email" placeholder="you@example.com" /></label><button className="button button-gold modal-submit">Continue <Arrow dark /></button><span className="modal-help">Need help signing in? <a href="mailto:support@conglomeratebank.com">Contact support</a></span></div></div>}
    </main>
  )
}

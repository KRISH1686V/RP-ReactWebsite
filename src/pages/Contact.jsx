import React from 'react'

const options = [
  {
    title: 'Collaboration',
    description: 'Partnerships and demos.',
  },
  {
    title: 'Research',
    description: 'Lab-focused robotics work.',
  },
  {
    title: 'Implementation',
    description: 'Custom automation support.',
  },
  {
    title: 'Learning & Programs',
    description: 'Learning, internships, and training.',
  },
]

const connect = [
  'Robotics research and development',
  'Lab automation systems',
  'AI and robotics',
  'Training and internships',
]

export default function Contact() {
  return (
    <>
      <section className="page-hero section-shell">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Collaborate with RoboParadigm</p>
            <h1>Work with us on robotics.</h1>
            <p className="hero-text">
              Open to collaborations.
            </p>
          </div>
          <div className="hero-panel card-surface media-panel">
            <div className="logo-gallery-shell compact">
              <div className="brand-strip">
                <div className="brand-icon">
                  <img src="/logo.svg" alt="RoboParadigm logo" />
                </div>
                <div>
                  <p className="panel-kicker">Contact panel</p>
                  <h2>Logo plus media space.</h2>
                </div>
              </div>
              <div className="gallery-rail">
                <div className="gallery-slot">
                  <span>Media slot</span>
                  <small>Contact image.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Collaboration areas</p>
            <h2>Choose a path.</h2>
          </div>
          <div className="contact-grid">
            {options.map((option) => (
              <article className="card-surface contact-card" key={option.title}>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container two-col-layout">
          <div className="card-surface text-card">
            <p className="eyebrow">What we can discuss</p>
            <h2>Topics we discuss.</h2>
            <div className="list-surface slim">
              {connect.map((item) => (
                <div className="list-row" key={item}>
                  <span>•</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card-surface contact-panel">
            <p className="eyebrow">Direct action</p>
            <h2>Get in touch.</h2>
            <div className="hero-actions vertical">
              <a href="mailto:contact@roboparadigm.org" className="cta-button primary">Send email</a>
              <a href="/architecture" className="cta-button secondary">View architecture</a>
            </div>
            <p className="contact-note">India</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-surface split-callout">
            <div>
              <p className="eyebrow">Join RoboParadigm</p>
              <h2>Join RoboParadigm.</h2>
            </div>
            <a href="/" className="cta-button secondary">Return home</a>
          </div>
        </div>
      </section>
    </>
  )
}

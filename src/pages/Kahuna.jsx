import React from 'react'

const modules = [
  {
    name: 'OttoBot DIY Toy',
    summary: 'Placeholder content. Add details later.',
    imageHint: 'Add OttoBot photo',
  },
  {
    name: 'KukaBot Manipulator',
    summary: 'Placeholder content. Add details later.',
    imageHint: 'Add KukaBot photo',
  },
]

export default function Kahuna() {
  return (
    <>
      <section className="page-hero section-shell">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Kahuna platform</p>
            <h1>Kahuna.</h1>
            <p className="hero-text">OttoBot DIY toy and KukaBot manipulator. More content later.</p>
          </div>
          <div className="hero-panel card-surface media-panel">
            <div className="logo-gallery-shell compact">
              <div className="brand-strip">
                <div className="brand-icon">
                  <img src="/logo.svg" alt="RoboParadigm logo" />
                </div>
                <div>
                  <p className="panel-kicker">Kahuna media</p>
                  <h2>Space for future photos.</h2>
                </div>
              </div>
              <div className="gallery-rail two-up">
                <div className="gallery-slot">
                  <span>OttoBot</span>
                  <small>Add image later.</small>
                </div>
                <div className="gallery-slot">
                  <span>KukaBot</span>
                  <small>Add image later.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Overview</p>
            <h2>Placeholder setup.</h2>
          </div>
          <p className="section-intro">Add the full content later.</p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="project-stack">
            {modules.map((item) => (
              <article className="card-surface project-tile" key={item.name}>
                <div className="project-image-slot" aria-label={`${item.name} image slot`}>
                  <span>{item.imageHint}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-surface split-callout">
            <div>
              <p className="eyebrow">Next step</p>
              <h2>Add your final Kahuna content here later.</h2>
            </div>
            <a href="/contact" className="cta-button primary">Collaborate With Us</a>
          </div>
        </div>
      </section>
    </>
  )
}

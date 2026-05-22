import React from 'react'

const layers = [
  {
    number: '01',
    title: 'AI / Decision Layer',
    summary: 'Perceives, reasons, plans, and decides.',
  },
  {
    number: '02',
    title: 'Control Layer',
    summary: 'Turns intent into motion.',
  },
  {
    number: '03',
    title: 'Hardware Interface Layer',
    summary: 'Connects software to hardware.',
  },
  {
    number: '04',
    title: 'Power Layer',
    summary: 'Supplies and protects energy.',
  },
  {
    number: '05',
    title: 'Physical Structure',
    summary: 'Provides form and movement.',
  },
]

export default function Architecture() {
  return (
    <>
      <section className="page-hero section-shell">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Robotics architecture</p>
            <h1>The 5-layer stack.</h1>
            <p className="hero-text">AI, control, interface, power, structure.</p>
          </div>
          <div className="hero-panel card-surface media-panel">
            <div className="logo-gallery-shell compact">
              <div className="brand-strip">
                <div className="brand-icon">
                  <img src="/logo.svg" alt="RoboParadigm logo" />
                </div>
                <div>
                  <p className="panel-kicker">Architecture image space</p>
                  <h2>Space for the overview image.</h2>
                </div>
              </div>
              <div className="gallery-rail two-up">
                <div className="gallery-slot">
                  <span>Combined image</span>
                  <small>Overview image.</small>
                </div>
                <div className="gallery-slot">
                  <span>Layer detail</span>
                  <small>Layer image.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Architecture intro</p>
            <h2>Robots are complete systems.</h2>
          </div>
          <p className="section-intro">Five connected layers define the robot.</p>
        </div>
      </section>

      {layers.map((layer, index) => (
        <section className={`section ${index % 2 === 1 ? 'section-dark' : ''}`} key={layer.title}>
          <div className="container two-col-layout architecture-layout">
            <article className="card-surface text-card architecture-copy">
              <p className="eyebrow">Layer {layer.number}</p>
              <h2>{layer.title}</h2>
              <p>{layer.summary}</p>
            </article>
            <article className="card-surface media-panel">
              <div className="logo-gallery-shell compact">
                <div className="gallery-slot">
                  <span>{layer.title}</span>
                  <small>Layer image.</small>
                </div>
                <div className="gallery-slot inline">
                  <span>{layer.number}</span>
                  <div>
                    <strong>Alt text</strong>
                    <small>{layer.title}.</small>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      ))}
    </>
  )
}
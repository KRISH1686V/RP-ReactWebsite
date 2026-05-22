import React, { Suspense } from 'react'

const ThreeBackground = React.lazy(() => import('../components/ThreeBackground'))
const ArmViewer = React.lazy(() => import('../components/ArmViewer'))

const capabilities = [
  {
    title: 'Robotic Manipulation',
    description: 'Arms and manipulators for practical tasks.',
  },
  {
    title: 'Mobile Robotics',
    description: 'Mobile platforms for movement and transport.',
  },
  {
    title: 'Agentic AI',
    description: 'AI that helps robots decide and act.',
  },
]

const simpleLayers = [
  { number: '01', title: 'AI / Decision' },
  { number: '02', title: 'Control' },
  { number: '03', title: 'Hardware Interface' },
  { number: '04', title: 'Power' },
  { number: '05', title: 'Physical Structure' },
]

const highlights = [
  {
    name: '7-DOF Arm',
    detail: 'ROS 2 + MoveIt',
  },
  {
    name: 'ServoPilot',
    detail: 'PID tuning + diagnostics',
  },
  {
    name: 'Mobile Manipulator',
    detail: 'Rover + arm stack',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero section-shell hero-shell">
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
        <div className="hero-grid container">
          <div className="hero-copy">
            <p className="eyebrow">Full-stack robotics initiative</p>
            <h1>Intelligent robotic systems for real-world use.</h1>
            <p className="hero-text">
              RoboParadigm builds robotics for labs, learning, and automation.
            </p>
            <div className="hero-actions">
              <a href="/about" className="cta-button primary">Explore Projects</a>
              <a href="/contact" className="cta-button secondary">Collaborate With Us</a>
            </div>
            <div className="hero-metrics">
              <div>
                <strong>Affordable</strong>
                <span>built for practical use</span>
              </div>
              <div>
                <strong>Full stack</strong>
                <span>hardware to AI</span>
              </div>
              <div>
                <strong>Robot learning</strong>
                <span>learning-focused work</span>
              </div>
            </div>
          </div>

          <div className="hero-panel card-surface">
            <div className="panel-header">
              <p className="panel-kicker">Platform preview</p>
              <h2>3D arm viewer</h2>
            </div>
            <div className="hero-viewer">
              <Suspense fallback={null}>
                <ArmViewer />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What we do</p>
            <h2>Robotics that works.</h2>
          </div>
          <p className="section-intro">
            We design and build robotic systems.
          </p>
          <div className="capabilities-grid">
            {capabilities.map((item) => (
              <article className="card-surface capability-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container two-col-layout">
          <div>
            <div className="section-heading compact">
              <p className="eyebrow">5-layer robotics architecture</p>
              <h2>Five connected layers.</h2>
            </div>
            <p className="section-intro">
                AI, control, hardware interface, power, and structure.
            </p>
          </div>
          <div className="stack-grid">
            {simpleLayers.map((layer) => (
              <div className="stack-chip architecture-chip" key={layer.title}>
                <span>{layer.number}</span>
                <strong>{layer.title}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Project highlights</p>
            <h2>Current platforms.</h2>
          </div>
          <div className="project-stack">
            {highlights.map((item, index) => (
              <article className="card-surface project-tile" key={item.name}>
                <div className="project-head">
                  <span className="project-kicker">{`0${index + 1}`}</span>
                </div>
                <h3 className="project-title">{item.name}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-surface">
            <div>
              <p className="eyebrow">Why RoboParadigm</p>
              <h2>Affordable robots with a clear purpose.</h2>
              <p>Built for practical automation.</p>
            </div>
            <a href="/contact" className="cta-button primary">Join RoboParadigm</a>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container final-cta">
          <p className="eyebrow">Closing statement</p>
          <h2>RoboParadigm builds useful robotics.</h2>
          <p>That is the focus.</p>
          <a href="/contact" className="cta-button secondary">Collaborate With Us</a>
        </div>
      </section>
    </>
  )
}

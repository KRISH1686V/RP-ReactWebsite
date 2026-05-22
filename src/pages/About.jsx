import React from 'react'

const principles = [
  'Hardware and software are designed together.',
  'Interfaces stay measurable and testable.',
  'Built for labs and small industries.',
]

const process = [
  {
    title: 'Design',
    description: 'Plan the full system together.',
  },
  {
    title: 'Integrate',
    description: 'Connect control, perception, and hardware.',
  },
  {
    title: 'Validate',
    description: 'Test in simulation and on hardware.',
  },
  {
    title: 'Deploy',
    description: 'Iterate until it is ready to use.',
  },
]

const projects = [
  {
    id: 'arm',
    title: '7-DOF Robotic Arm',
    description: 'Precision manipulator for task execution.',
    details: [
      'ROS 2 and MoveIt are in place.',
      'Built for manipulation tasks.',
    ],
    tags: ['ROS 2', 'MoveIt', 'Kinematics', 'C++'],
  },
  {
    id: 'servopilot',
    title: 'ServoPilot',
    description: 'A tuning tool for actuator health.',
    details: [
      'Used on the arm platform.',
      'Focused on calibration and repeatability.',
    ],
    tags: ['PID Control', 'Python', 'Telemetry', 'Analysis'],
  },
  {
    id: 'mobile',
    title: 'Mobile Manipulator',
    description: 'A rover that supports navigation and manipulation.',
    details: [
      'Built for teleoperation.',
      'Combines mobility with robot control.',
    ],
    tags: ['Raspberry Pi', 'Nav2', 'ROS 2', 'Battery Systems'],
  },
]

export default function About() {
  return (
    <>
      <section className="page-hero section-shell">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">About RoboParadigm</p>
            <h1>Integrated robotics.</h1>
            <p className="hero-text">
              RoboParadigm focuses on full-stack robotics.
            </p>
          </div>
          <div className="hero-panel card-surface media-panel">
            <div className="logo-gallery-shell">
              <div className="brand-strip">
                <div className="brand-icon">
                  <img src="/logo.svg" alt="RoboParadigm logo" />
                </div>
                <div>
                  <p className="panel-kicker">Brand mark</p>
                  <h2>Space for the combined 5-layer image.</h2>
                </div>
              </div>
              <div className="gallery-rail two-up">
                <div className="gallery-slot">
                  <span>Photo slot 01</span>
                  <small>Architecture image</small>
                </div>
                <div className="gallery-slot">
                  <span>Photo slot 02</span>
                  <small>Robot or lab photo</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col-layout">
          <div className="card-surface text-card">
            <p className="eyebrow">Who we are</p>
            <h2>Full-stack robotics.</h2>
            <p>
              We combine hardware, control, and AI.
            </p>
          </div>
          <div className="card-surface text-card">
            <p className="eyebrow">Vision</p>
            <h2>Affordable systems for practical use.</h2>
            <p>Built for labs and small industries.</p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Mission</p>
            <h2>Design robots that work.</h2>
          </div>
          <div className="principles-grid">
            {principles.map((item) => (
              <article className="card-surface principle-card" key={item}>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading compact">
            <p className="eyebrow">Our approach</p>
            <h2>Simple process.</h2>
          </div>
          <div className="process-grid">
            {process.map((step, index) => (
              <article className="card-surface process-card" key={step.title} id={index === 0 ? 'architecture' : undefined}>
                <span className="process-index">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What makes us different</p>
            <h2>Platform-based robotics.</h2>
          </div>
          <div className="project-stack">
            {projects.map((project) => (
              <article className="card-surface project-detail-card" key={project.id} id={project.id}>
                <div className="project-detail-header">
                  <div>
                    <p className="eyebrow">System {project.id}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p className="project-summary">{project.description}</p>
                </div>
                <div className="project-columns">
                  <ul className="detail-list">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-surface split-callout">
            <div>
              <p className="eyebrow">Core message</p>
              <h2>Full-stack robotics from hardware to AI.</h2>
            </div>
            <a href="/architecture" className="cta-button secondary">View architecture</a>
          </div>
        </div>
      </section>
    </>
  )
}

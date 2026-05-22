import React, { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Architecture from './pages/Architecture'
import Kahuna from './pages/Kahuna'
import Contact from './pages/Contact'

function Nav() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="nav-container">
          <NavLink to="/" className="nav-logo">
            <span className="logo-mark" aria-hidden="true">
              <img src="/logo.svg" alt="" />
            </span>
            <span className="logo-text">
              <strong>RoboParadigm</strong>
            </span>
          </NavLink>
          <div className="nav-menu">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              About
            </NavLink>
            <NavLink to="/architecture" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Architecture
            </NavLink>
            <NavLink to="/kahuna" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Kahuna
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link nav-cta${isActive ? ' active' : ''}`}>
              Contact
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content container">
        <div>
          <p className="eyebrow">RoboParadigm</p>
            <h3>Building intelligent robotic systems for real-world automation.</h3>
        </div>
          <p className="footer-copy">From perception to execution, every layer is designed to work as one system.</p>
      </div>
      <div className="footer-bottom">
        <p>© 2026 RoboParadigm. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark'
    }

    return window.localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    document.body.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <BrowserRouter>
      <div className="app-root">
        <div className="ambient-grid" aria-hidden="true" />
        <div className="ambient-orbit ambient-orbit-one" aria-hidden="true" />
        <div className="ambient-orbit ambient-orbit-two" aria-hidden="true" />
        <div className="theme-dock">
          <button
            type="button"
            className={`theme-toggle${theme === 'dark' ? ' is-dark' : ' is-light'}`}
            onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <span className="theme-toggle-track" aria-hidden="true">
              <span className="theme-toggle-sun">☀</span>
              <span className="theme-toggle-moon">☾</span>
              <span className="theme-toggle-thumb" />
            </span>
          </button>
        </div>
        <Nav />
        <main className="site-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/kahuna" element={<Kahuna />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

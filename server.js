const express = require('express')
const path = require('path')

// -----------------------------
// Basic server setup
// -----------------------------
const app = express()
const port = process.env.PORT || 3000
const distPath = path.join(__dirname, 'dist')

// -----------------------------
// Team notes (where to edit)
// -----------------------------
// 1) Add or replace images:
//    - Put image files in: public/images/
//    - Use them in React as: /images/your-file.png
//
// 2) Change website content (text/sections):
//    - Edit React page files in: src/pages/
//    - Example files: Home.jsx, About.jsx, Kahuna.jsx, Contact.jsx
//
// 3) Change global styles/colors/theme:
//    - Edit: src/index.css
//
// 4) Add backend API endpoints (optional):
//    - Add routes ABOVE the SPA fallback below.
//    - Example: app.get('/api/health', (req, res) => res.json({ ok: true }))

// Serve built frontend files (JS/CSS/assets) from /dist.
app.use(express.static(distPath))

// SPA fallback:
// Any non-file route should return index.html so React Router handles navigation.
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

// Start the HTTP server.
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})

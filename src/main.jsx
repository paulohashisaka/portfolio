import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './projects.css'

const container = document.getElementById('root')
// The production build prerenders the markup (scripts/prerender.mjs); hydrate it when present.
if (container.hasChildNodes()) hydrateRoot(container, <App />)
else createRoot(container).render(<App />)

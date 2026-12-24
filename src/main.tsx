import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

// GitHub Pages cannot rewrite deep links (/Raqez/timer → index.html without a 404).
// Hash URLs (/Raqez/#/timer) always hit the real index.html, so no 404 in the console.
// Migrate old path-based links before the router mounts.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const path = window.location.pathname
const legacyRoute = base
  ? path.startsWith(`${base}/`)
    ? path.slice(base.length)
    : ''
  : path === '/'
    ? ''
    : path
if (legacyRoute && legacyRoute !== '/') {
  window.history.replaceState(
    null,
    '',
    `${base}/#${legacyRoute}${window.location.search}${window.location.hash}`,
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <App />
  </HashRouter>,
)

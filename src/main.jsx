import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Global error handler to display errors on the page
window.addEventListener('error', (event) => {
  const errorDiv = document.createElement('div')
  errorDiv.style.cssText = 'position:fixed;top:0;left:0;width:100%;background:#fee2e2;color:#991b2b;padding:20px;font-family:monospace;z-index:99999;border:2px solid #ef4444;'
  errorDiv.innerHTML = '<h2 style="margin:0 0 10px 0;">JavaScript Error:</h2><pre style="white-space:pre-wrap;">' + event.error?.message + '\n\n' + event.error?.stack + '</pre>'
  document.body.appendChild(errorDiv)
  console.error('Global error:', event.error)
})

window.addEventListener('unhandledrejection', (event) => {
  const errorDiv = document.createElement('div')
  errorDiv.style.cssText = 'position:fixed;top:0;left:0;width:100%;background:#fee2e2;color:#991b2b;padding:20px;font-family:monospace;z-index:99999;border:2px solid #ef4444;'
  errorDiv.innerHTML = '<h2 style="margin:0 0 10px 0;">Unhandled Promise Rejection:</h2><pre style="white-space:pre-wrap;">' + (event.reason?.message || event.reason) + '\n\n' + (event.reason?.stack || '') + '</pre>'
  document.body.appendChild(errorDiv)
  console.error('Unhandled rejection:', event.reason)
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

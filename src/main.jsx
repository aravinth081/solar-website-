import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Set to false to restore the full Solar Arise website
const SHOW_BLANK_WHITE_PAGE = true

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {SHOW_BLANK_WHITE_PAGE ? (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: '#ffffff',
        }}
      />
    ) : (
      <App />
    )}
  </StrictMode>,
)

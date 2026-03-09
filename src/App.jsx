import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      padding: '2rem',
    }}>
      <img src={reactLogo} alt="React Logo" style={{ width: 80, marginBottom: 24 }} />
      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 16 }}>Coming Soon</h1>
      <p style={{ fontSize: '1.2rem', maxWidth: 400, textAlign: 'center', marginBottom: 32 }}>
        Our portfolio site is under construction. Stay tuned for something amazing!
      </p>
      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#1da1f2',
            color: '#fff',
            padding: '0.5rem 1.2rem',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: 500,
            transition: 'background 0.2s',
          }}
        >
          Twitter
        </a>
        <a
          href="mailto:your@email.com"
          style={{
            background: '#764ba2',
            color: '#fff',
            padding: '0.5rem 1.2rem',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: 500,
            transition: 'background 0.2s',
          }}
        >
          Email
        </a>
      </div>
    </div>
  )
}

export default App

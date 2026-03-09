import { useEffect, useState } from 'react'

function App() {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.')
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { overflow: hidden; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }

        .page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: #0a0a0a;
          color: #e0e0e0;
          font-family: 'Space Grotesk', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: rgba(99, 102, 241, 0.15);
          top: -150px; left: -100px;
          animation: float 8s ease-in-out infinite;
        }
        .orb-2 {
          width: 400px; height: 400px;
          background: rgba(236, 72, 153, 0.12);
          bottom: -100px; right: -80px;
          animation: float 10s ease-in-out infinite 2s;
        }
        .orb-3 {
          width: 300px; height: 300px;
          background: rgba(16, 185, 129, 0.1);
          top: 50%; left: 60%;
          animation: float 12s ease-in-out infinite 4s;
        }

        .content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 2rem;
          animation: slideUp 1s ease-out;
        }

        .icon-wrapper {
          margin-bottom: 2.5rem;
          display: inline-block;
        }
        .construction-icon {
          width: 80px; height: 80px;
          animation: float 4s ease-in-out infinite;
        }
        .construction-icon circle {
          stroke: #f59e0b;
          stroke-width: 2;
          fill: none;
          stroke-dasharray: 283;
          stroke-dashoffset: 283;
          animation: dash 2s ease-out forwards;
        }
        .construction-icon path {
          fill: #f59e0b;
          opacity: 0;
          animation: slideUp 0.8s ease-out 0.5s forwards;
        }

        .title {
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #fff 0%, #a5b4fc 50%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .subtitle {
          font-size: clamp(1rem, 2.5vw, 1.3rem);
          color: #737373;
          max-width: 500px;
          margin: 0 auto 2.5rem;
          line-height: 1.6;
        }

        .status-bar {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 999px;
          padding: 0.6rem 1.5rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(0.75rem, 1.5vw, 0.9rem);
          color: #a3a3a3;
          backdrop-filter: blur(10px);
          margin-bottom: 2rem;
        }

        .status-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #f59e0b;
          animation: pulse 2s ease-in-out infinite;
        }

        .separator {
          width: 60px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          margin: 0 auto 2rem;
        }

        .footer-text {
          font-size: 0.8rem;
          color: #525252;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        @media (max-width: 480px) {
          .content { padding: 1.5rem; }
          .construction-icon { width: 60px; height: 60px; }
          .icon-wrapper { margin-bottom: 2rem; }
        }
      `}</style>

      <div className="page">
        <div className="grid-bg" />
        <div className="glow-orb orb-1" />
        <div className="glow-orb orb-2" />
        <div className="glow-orb orb-3" />

        <div className="content">
          <div className="icon-wrapper">
            <svg className="construction-icon" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" />
              <path d="M50 25 L55 45 L75 45 L59 57 L65 75 L50 63 L35 75 L41 57 L25 45 L45 45 Z" />
            </svg>
          </div>

          <h1 className="title">Under<br />Construction</h1>

          <p className="subtitle">
            Something awesome is being built here. Hang tight &mdash; it&apos;ll be worth the wait.
          </p>

          <div className="status-bar">
            <span className="status-dot" />
            <span>building{dots}</span>
          </div>

          <div className="separator" />

          <p className="footer-text">Portfolio &bull; Coming Soon</p>
        </div>
      </div>
    </>
  )
}

export default App

import React, { useState, useEffect } from 'react'

export default function App() {
  const [phone, setPhone] = useState('')
  const [running, setRunning] = useState(false)
  const [percent, setPercent] = useState(0)
  const [language, setLanguage] = useState('EN')

  useEffect(() => {
    let t
    if (running) {
      t = setInterval(() => {
        setPercent(p => {
          let add = Math.floor(Math.random()*6) + 1
          let next = p + add
          if (next >= 98) {
            return 42
          }
          return Math.min(next, 99)
        })
      }, 900)
    }
    return () => clearInterval(t)
  }, [running])

  function startCall() {
    if (!phone.match(/^\+?\d{6,15}$/)) {
      alert('Please enter a valid phone number')
      return
    }
    setPercent(0)
    setRunning(true)
  }

  function stopCall() {
    setRunning(false)
    setPercent(0)
  }

  function toggleLanguage() {
    setLanguage(lang => lang === 'EN' ? 'ES' : 'EN')
  }

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="animated-bg"></div>
      
      {/* Floating Decorative Icons */}
      <div className="floating-icons">
        <div className="floating-icon icon-1">📡</div>
        <div className="floating-icon icon-2">📞</div>
        <div className="floating-icon icon-3">🔄</div>
        <div className="floating-icon icon-4">⚡</div>
      </div>

      {/* Language Switch */}
      <button className="language-switch" onClick={toggleLanguage}>
        <span className="globe-icon">🌐</span>
        <span className="lang-text">{language}</span>
      </button>

      <div className="container">
        <div className="header">
          <h1 className="title">CallProgress</h1>
          <p className="subtitle">Advanced Call Management System</p>
        </div>

        <div className="main-content">
          <div className="phone-section">
            <label className="phone-label">Phone Number</label>
            <div className="phone-input-container">
              <span className="phone-icon">📱</span>
              <input 
                type="tel"
                value={phone} 
                onChange={e => setPhone(e.target.value)} 
                placeholder="+1 (555) 123-4567"
                className="phone-input"
              />
            </div>
          </div>

          <div className="progress-section">
            <div className="progress-header">
              <span className="progress-label">Call Progress</span>
              <div className={`status-pill ${running ? 'active' : 'idle'}`}>
                <span className="status-text">{running ? 'ACTIVE' : 'IDLE'}</span>
                <div className="status-glow"></div>
              </div>
            </div>
            
            <div className="progress-container">
              <div className="wave-progress-bar">
                <div className="progress-track">
                  <div 
                    className="progress-wave" 
                    style={{width: `${percent}%`}}
                  >
                    <div className="wave-ripple"></div>
                    <div className="wave-ripple delay-1"></div>
                    <div className="wave-ripple delay-2"></div>
                  </div>
                </div>
              </div>
              <div className="progress-percentage">
                <span className="percentage-number">{Math.round(percent)}</span>
                <span className="percentage-symbol">%</span>
              </div>
            </div>
          </div>

          <div className="controls">
            <button 
              onClick={startCall} 
              disabled={running} 
              className="btn btn-start"
            >
              <span className="btn-text">Start Call</span>
              <div className="btn-ripple"></div>
            </button>
            <button 
              onClick={stopCall} 
              disabled={!running} 
              className="btn btn-stop"
            >
              <span className="btn-text">End Call</span>
              <div className="btn-shake"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

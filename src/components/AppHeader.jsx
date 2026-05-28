import React from 'react'

function AppHeader() {
  return (
    <div className="app-header">
      <div className="app-brand">
        <div className="brand-icon">⚡</div>
        <div className="brand-name">PulseData</div>
      </div>
      <div className="header-right">
        <div className="notif-btn">
          🔔
          <div className="notif-dot"></div>
        </div>
        <div className="avatar">TK</div>
      </div>
    </div>
  )
}

export default AppHeader

// Made with Bob

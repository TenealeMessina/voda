import React, { useState } from 'react'

function BottomNav() {
  const [activeNav, setActiveNav] = useState('home')

  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'buy', icon: '🛍️', label: 'Buy' },
    { id: 'usage', icon: '📊', label: 'Usage' },
    { id: 'history', icon: '🕐', label: 'History' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ]

  return (
    <div className="bottom-nav">
      {navItems.map(item => (
        <div 
          key={item.id}
          className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
          onClick={() => setActiveNav(item.id)}
        >
          <div className="nav-icon">{item.icon}</div>
          <div className="nav-label">{item.label}</div>
        </div>
      ))}
    </div>
  )
}

export default BottomNav

// Made with Bob

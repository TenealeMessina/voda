import React, { useState } from 'react'

function QuickActions() {
  const [activeAction, setActiveAction] = useState('data')

  const actions = [
    { id: 'data', icon: '📡', label: 'Data' },
    { id: 'airtime', icon: '📞', label: 'Airtime' },
    { id: 'night', icon: '🌙', label: 'Night Data' },
    { id: 'family', icon: '👨‍👩‍👧', label: 'Family' },
    { id: 'usage', icon: '📊', label: 'Usage' },
  ]

  return (
    <>
      <div className="section-header">
        <div className="section-title">Quick Actions</div>
      </div>
      <div className="quick-actions">
        {actions.map(action => (
          <div 
            key={action.id}
            className={`qa-btn ${activeAction === action.id ? 'active' : ''}`}
            onClick={() => setActiveAction(action.id)}
          >
            <div className="qa-icon">{action.icon}</div>
            <div className="qa-label">{action.label}</div>
          </div>
        ))}
      </div>
    </>
  )
}

export default QuickActions

// Made with Bob

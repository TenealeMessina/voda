import React from 'react'

function SuccessOverlay({ isOpen, data, onClose }) {
  if (!data) return null

  const size = data.details.split('·')[0].trim()
  const message = `Your ${size} bundle (${data.name}) has been activated on your MTN SIM. SMS confirmation sent.`

  return (
    <div className={`success-overlay ${isOpen ? 'open' : ''}`}>
      <div className="success-ring">✓</div>
      <div className="success-title">Bundle Activated!</div>
      <div className="success-sub">{message}</div>
      <button className="success-close" onClick={onClose}>Done</button>
    </div>
  )
}

export default SuccessOverlay

// Made with Bob

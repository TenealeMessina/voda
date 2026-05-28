import React, { useState, useEffect } from 'react'

function StatusBar() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const h = now.getHours().toString().padStart(2, '0')
      const m = now.getMinutes().toString().padStart(2, '0')
      setTime(`${h}:${m}`)
    }
    
    updateClock()
    const interval = setInterval(updateClock, 10000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="status-bar">
      <div className="status-time">{time}</div>
      <div className="status-icons">
        <div className="signal-bars">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#fff', marginLeft: '2px' }}>5G</span>
        <div className="battery">
          <div className="battery-fill"></div>
        </div>
      </div>
    </div>
  )
}

export default StatusBar

// Made with Bob

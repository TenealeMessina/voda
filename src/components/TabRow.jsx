import React from 'react'

function TabRow({ currentTab, onTabChange }) {
  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'daily', label: 'Daily' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
  ]

  return (
    <div className="tab-row">
      {tabs.map(tab => (
        <div 
          key={tab.id}
          className={`tab ${currentTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </div>
      ))}
    </div>
  )
}

export default TabRow

// Made with Bob

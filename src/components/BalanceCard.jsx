import React from 'react'

function BalanceCard() {
  return (
    <div className="balance-card">
      <div className="balance-row">
        <div>
          <div className="balance-label">Airtime Balance</div>
          <div className="balance-amount"><span>R</span> 48.50</div>
        </div>
        <div className="balance-network">MTN</div>
      </div>
      <div className="data-ring-wrap">
        <div className="ring-wrap">
          <svg className="ring-svg" viewBox="0 0 64 64" width="64" height="64">
            <circle className="ring-track" cx="32" cy="32" r="26"/>
            <circle className="ring-fill" cx="32" cy="32" r="26"/>
          </svg>
          <div className="ring-centre">
            <div className="ring-pct">69%</div>
          </div>
        </div>
        <div className="data-info">
          <div className="data-info-row">
            <div>
              <div className="data-stat-label">Remaining</div>
              <div className="data-stat-val">6.9 GB</div>
            </div>
            <div>
              <div className="data-stat-label">Used</div>
              <div className="data-stat-val">3.1 GB</div>
            </div>
          </div>
          <div className="expiry-badge">⏳ Expires in 12 days</div>
        </div>
      </div>
    </div>
  )
}

export default BalanceCard

// Made with Bob

import React, { useEffect } from 'react'

function PurchaseSheet({ isOpen, data, onClose, onConfirm }) {
  useEffect(() => {
    const handleClick = (e) => {
      if (e.target.id === 'purchaseOverlay') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('click', handleClick)
    }

    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [isOpen, onClose])

  if (!data) return null

  return (
    <div 
      id="purchaseOverlay"
      className={`overlay ${isOpen ? 'open' : ''}`}
    >
      <div className="sheet">
        <div className="sheet-handle"></div>
        <div className="sheet-title">{data.name}</div>
        <div className="sheet-sub">Confirm your purchase</div>
        <div className="sheet-row">
          <span className="sheet-row-label">Bundle</span>
          <span className="sheet-row-val">{data.details}</span>
        </div>
        <div className="sheet-row">
          <span className="sheet-row-label">Network</span>
          <span className="sheet-row-val">MTN</span>
        </div>
        <div className="sheet-row">
          <span className="sheet-row-label">Pay via</span>
          <span className="sheet-row-val">Airtime Balance</span>
        </div>
        <div className="sheet-row">
          <span className="sheet-row-label">Price (incl. VAT)</span>
          <span className="sheet-row-val accent">{data.price}</span>
        </div>
        <button className="confirm-btn" onClick={onConfirm}>
          Confirm Purchase 🔐
        </button>
        <span className="cancel-link" onClick={onClose}>Cancel</span>
      </div>
    </div>
  )
}

export default PurchaseSheet

// Made with Bob

import React from 'react'
import { bundlesData } from '../data/bundles'

function BundlesList({ currentTab, onOpenSheet }) {
  const bundles = bundlesData[currentTab] || bundlesData.all

  return (
    <div className="bundles-list">
      {bundles.map((bundle, index) => (
        <div 
          key={index}
          className={`bundle-card ${bundle.featured ? 'featured' : ''}`}
          onClick={() => onOpenSheet(bundle.name, `${bundle.size} · ${bundle.validity}`, `${bundle.price}.00`)}
        >
          <div className="bundle-icon-wrap">{bundle.icon}</div>
          <div className="bundle-body">
            <div className="bundle-name">
              {bundle.name}
              {bundle.badge === 'best' && <span className="bundle-badge badge-best">Best Value</span>}
              {bundle.badge === 'hot' && <span className="bundle-badge badge-hot">🔥 Popular</span>}
              {bundle.badge === 'new' && <span className="bundle-badge badge-new">New</span>}
            </div>
            <div className="bundle-meta">
              {bundle.size}
              <span className="meta-dot"></span>
              {bundle.validity}
              <span className="meta-dot"></span>
              4G LTE
            </div>
          </div>
          <div className="bundle-right">
            <div className="bundle-price">
              <span>R</span>{bundle.price.replace('R', '')}
            </div>
            <div className="bundle-vat">Incl. VAT</div>
            <button 
              className="buy-btn"
              onClick={(e) => {
                e.stopPropagation()
                onOpenSheet(bundle.name, `${bundle.size} · ${bundle.validity}`, `${bundle.price}.00`)
              }}
            >
              Buy
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default BundlesList

// Made with Bob

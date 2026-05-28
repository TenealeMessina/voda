import React, { useState, useEffect } from 'react'
import StatusBar from './StatusBar'
import AppHeader from './AppHeader'
import Greeting from './Greeting'
import BalanceCard from './BalanceCard'
import PromoBanner from './PromoBanner'
import QuickActions from './QuickActions'
import TabRow from './TabRow'
import BundlesList from './BundlesList'
import BottomNav from './BottomNav'
import PurchaseSheet from './PurchaseSheet'
import SuccessOverlay from './SuccessOverlay'

function PhoneFrame() {
  const [currentTab, setCurrentTab] = useState('all')
  const [purchaseData, setPurchaseData] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleOpenSheet = (name, details, price) => {
    setPurchaseData({ name, details, price })
  }

  const handleCloseSheet = () => {
    setPurchaseData(null)
  }

  const handleConfirmPurchase = () => {
    const bundle = purchaseData.name
    const size = purchaseData.details.split('·')[0].trim()
    handleCloseSheet()
    setShowSuccess(true)
  }

  const handleCloseSuccess = () => {
    setShowSuccess(false)
  }

  return (
    <div className="phone-wrap">
      <div className="phone-frame">
        <div className="app-screen" id="appScreen">
          <StatusBar />
          <AppHeader />
          <Greeting />
          <BalanceCard />
          <PromoBanner />
          <QuickActions />
          <TabRow currentTab={currentTab} onTabChange={setCurrentTab} />
          
          <div className="section-header" style={{ marginTop: 0 }}>
            <div className="section-title">Data Bundles</div>
            <a className="section-link">See all →</a>
          </div>

          <BundlesList currentTab={currentTab} onOpenSheet={handleOpenSheet} />
          
          <div style={{ height: '20px' }}></div>
        </div>

        <BottomNav />

        <PurchaseSheet 
          isOpen={!!purchaseData}
          data={purchaseData}
          onClose={handleCloseSheet}
          onConfirm={handleConfirmPurchase}
        />

        <SuccessOverlay 
          isOpen={showSuccess}
          data={purchaseData}
          onClose={handleCloseSuccess}
        />
      </div>
    </div>
  )
}

export default PhoneFrame

// Made with Bob

import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ContentGenerator from './components/ContentGenerator'
import BrandManager from './components/BrandManager'
import Scheduler from './components/Scheduler'
import { ContentProvider } from './context/ContentContext'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'generate':
        return <ContentGenerator />
      case 'brands':
        return <BrandManager />
      case 'scheduler':
        return <Scheduler />
      default:
        return <Dashboard />
    }
  }

  return (
    <ContentProvider>
      <div className="flex h-screen bg-dark-bg text-dark-text">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            {renderMainContent()}
          </main>
        </div>
      </div>
    </ContentProvider>
  )
}

export default App
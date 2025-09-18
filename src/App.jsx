import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ContentGenerator from './components/ContentGenerator'
import BrandManager from './components/BrandManager'
import Scheduler from './components/Scheduler'
import Analytics from './components/Analytics'
import Settings from './components/Settings'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'generate':
        return <ContentGenerator />
      case 'brands':
        return <BrandManager />
      case 'scheduler':
        return <Scheduler />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="flex h-screen bg-dark-bg text-dark-text">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto p-6">
            {renderActiveView()}
          </main>
        </div>
      </div>
    </AppProvider>
  )
}

export default App
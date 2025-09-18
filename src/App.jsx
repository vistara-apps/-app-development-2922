import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import ContentCreator from './pages/ContentCreator'
import BrandManager from './pages/BrandManager'
import ScheduledPosts from './pages/ScheduledPosts'
import AIAssistant from './pages/AIAssistant'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<ContentCreator />} />
            <Route path="/brands" element={<BrandManager />} />
            <Route path="/scheduled" element={<ScheduledPosts />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
          </Routes>
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App
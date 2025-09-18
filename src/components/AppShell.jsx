import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  PenTool, 
  Palette, 
  Calendar, 
  Bot, 
  Settings,
  Menu,
  X,
  Sparkles
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Create Content', href: '/create', icon: PenTool },
  { name: 'Brand Manager', href: '/brands', icon: Palette },
  { name: 'Scheduled Posts', href: '/scheduled', icon: Calendar },
  { name: 'AI Assistant', href: '/ai-assistant', icon: Bot },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user, aiCredits } = useApp()

  return (
    <div className="flex h-screen bg-bg">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-textPrimary">ContentSpark AI</h1>
              <p className="text-xs text-textSecondary">{user.subscriptionTier} Plan</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* User info & credits */}
          <div className="px-4 py-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-textSecondary">AI Credits</span>
              <span className="text-sm font-medium text-primary">{aiCredits}</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user.email[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-textPrimary truncate">{user.email}</p>
                <p className="text-xs text-textSecondary">{user.subscriptionTier} Plan</p>
              </div>
              <Settings className="w-4 h-4 text-textSecondary" />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-surface border-b border-gray-100">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md text-textSecondary hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-bold text-textPrimary">ContentSpark AI</span>
          </div>
          <div className="w-9" /> {/* Spacer for center alignment */}
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
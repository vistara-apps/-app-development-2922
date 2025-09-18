import React from 'react'
import { 
  LayoutDashboard, 
  Sparkles, 
  Palette, 
  Calendar, 
  BarChart3, 
  Settings, 
  Zap 
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'generate', name: 'AI Generator', icon: Sparkles },
  { id: 'brands', name: 'Brand Manager', icon: Palette },
  { id: 'scheduler', name: 'Scheduler', icon: Calendar },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  { id: 'settings', name: 'Settings', icon: Settings },
]

export default function Sidebar({ activeView, setActiveView }) {
  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-dark-text">ContentSpark</h1>
            <p className="text-xs text-dark-textSecondary">AI-Powered</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={clsx(
                'w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors',
                activeView === item.id
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-dark-textSecondary hover:text-dark-text hover:bg-dark-card'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          )
        })}
      </nav>

      {/* Subscription Info */}
      <div className="p-4 border-t border-dark-border">
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="text-sm font-medium text-dark-text mb-1">Pro Plan</div>
          <div className="text-xs text-dark-textSecondary">50 AI credits remaining</div>
          <button className="w-full mt-3 px-3 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  )
}
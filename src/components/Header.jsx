import React from 'react'
import { Search, Bell, Plus } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-dark-surface border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-textSecondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search content, brands, or schedules..."
              className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-dark-border rounded-md transition-colors duration-200">
            <Bell className="w-5 h-5 text-dark-textSecondary" />
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Create Content</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
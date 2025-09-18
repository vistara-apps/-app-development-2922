import React from 'react'
import { Bell, Search, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="h-16 bg-dark-surface border-b border-dark-border flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-textSecondary" />
          <input
            type="text"
            placeholder="Search content, brands, or posts..."
            className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-dark-card rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-dark-textSecondary" />
        </button>
        <button className="p-2 hover:bg-dark-card rounded-lg transition-colors">
          <User className="w-5 h-5 text-dark-textSecondary" />
        </button>
      </div>
    </header>
  )
}
import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Zap,
  Check,
  Crown,
  Settings as SettingsIcon
} from 'lucide-react'

export default function Settings() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('account')

  const tabs = [
    { id: 'account', name: 'Account', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard }
  ]

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      current: false,
      features: [
        '5 AI credits per month',
        '1 brand profile',
        '10 scheduled posts',
        'Basic analytics'
      ]
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      current: true,
      features: [
        '100 AI credits per month',
        'Unlimited brand profiles',
        'Unlimited scheduled posts',
        'Advanced analytics',
        'Priority support'
      ]
    },
    {
      name: 'Team',
      price: '$79',
      period: '/month',
      current: false,
      features: [
        '500 AI credits per month',
        'Team collaboration',
        'Custom brand guidelines',
        'Advanced analytics',
        'Priority support',
        'API access'
      ]
    }
  ]

  const renderAccountTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-dark-text mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Email</label>
            <input
              type="email"
              value={state.user.email}
              className="input-field"
              readOnly
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Member since</label>
            <input
              type="text"
              value={new Date(state.user.createdAt).toLocaleDateString()}
              className="input-field"
              readOnly
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-dark-text mb-4">AI Usage</h3>
        <div className="card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text font-medium">AI Credits Remaining</p>
              <p className="text-2xl font-bold text-primary">{state.aiCredits}</p>
            </div>
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-dark-border rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${(state.aiCredits / 100) * 100}%` }}
              />
            </div>
            <p className="text-xs text-dark-textSecondary mt-2">
              Resets on {new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-dark-text mb-4">Email Notifications</h3>
        <div className="space-y-4">
          {[
            { id: 'posts', label: 'Post scheduling reminders', description: 'Get notified before your posts go live' },
            { id: 'analytics', label: 'Weekly analytics summary', description: 'Receive performance insights every week' },
            { id: 'credits', label: 'AI credit alerts', description: 'Notify when credits are running low' },
            { id: 'features', label: 'New feature announcements', description: 'Stay updated with new features' }
          ].map(notification => (
            <div key={notification.id} className="flex items-center justify-between p-4 bg-dark-surface border border-dark-border rounded-lg">
              <div>
                <p className="text-dark-text font-medium">{notification.label}</p>
                <p className="text-sm text-dark-textSecondary">{notification.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-dark-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-dark-text mb-4">Password & Security</h3>
        <div className="space-y-4">
          <button className="w-full p-4 text-left bg-dark-surface border border-dark-border rounded-lg hover:bg-dark-card transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text font-medium">Change Password</p>
                <p className="text-sm text-dark-textSecondary">Update your account password</p>
              </div>
              <div className="text-dark-textSecondary">→</div>
            </div>
          </button>
          
          <button className="w-full p-4 text-left bg-dark-surface border border-dark-border rounded-lg hover:bg-dark-card transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-text font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-dark-textSecondary">Add an extra layer of security</p>
              </div>
              <div className="text-dark-textSecondary">→</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )

  const renderBillingTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-dark-text mb-4">Current Plan</h3>
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <Crown className="w-5 h-5 text-primary" />
                <span className="text-lg font-semibold text-dark-text">Pro Plan</span>
              </div>
              <p className="text-dark-textSecondary">$29/month • Next billing: Feb 15, 2024</p>
            </div>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
              Manage
            </button>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-dark-text mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map(plan => (
            <div 
              key={plan.name}
              className={`card transition-all ${plan.current ? 'ring-2 ring-primary bg-primary/5' : ''}`}
            >
              <div className="text-center">
                <h4 className="text-lg font-semibold text-dark-text">{plan.name}</h4>
                <div className="mt-2 mb-4">
                  <span className="text-3xl font-bold text-dark-text">{plan.price}</span>
                  <span className="text-dark-textSecondary">{plan.period}</span>
                </div>
                
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-dark-textSecondary">
                      <Check className="w-4 h-4 text-green-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`w-full py-2 rounded-lg font-medium transition-colors ${
                    plan.current 
                      ? 'bg-dark-border text-dark-textSecondary cursor-not-allowed' 
                      : 'bg-primary text-white hover:bg-primary/90'
                  }`}
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return renderAccountTab()
      case 'notifications':
        return renderNotificationsTab()
      case 'security':
        return renderSecurityTab()
      case 'billing':
        return renderBillingTab()
      default:
        return renderAccountTab()
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text mb-2">Settings</h1>
        <p className="text-dark-textSecondary">Manage your account preferences and settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-dark-textSecondary hover:text-dark-text hover:bg-dark-card'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="card">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}
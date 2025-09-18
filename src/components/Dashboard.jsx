import React from 'react'
import { useApp } from '../context/AppContext'
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Zap,
  Instagram,
  Twitter,
  Linkedin,
  ArrowUpRight,
  Clock
} from 'lucide-react'
import { clsx } from 'clsx'

export default function Dashboard() {
  const { state } = useApp()

  const stats = [
    {
      label: 'Posts This Month',
      value: '24',
      change: '+12%',
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      label: 'Total Engagement',
      value: '3.2K',
      change: '+8%',
      icon: Users,
      color: 'text-blue-400'
    },
    {
      label: 'Scheduled Posts',
      value: '12',
      change: '+5',
      icon: Calendar,
      color: 'text-purple-400'
    },
    {
      label: 'AI Credits Left',
      value: state.aiCredits.toString(),
      change: 'Pro Plan',
      icon: Zap,
      color: 'text-yellow-400'
    }
  ]

  const recentPosts = [
    {
      id: '1',
      content: 'Just launched our new feature! 🚀 Excited to see how it helps creators...',
      platform: 'twitter',
      scheduledFor: '2024-01-15T14:30:00Z',
      status: 'scheduled'
    },
    {
      id: '2',
      content: 'Behind the scenes of content creation process. Here\'s what we learned...',
      platform: 'linkedin',
      scheduledFor: '2024-01-15T10:00:00Z',
      status: 'published'
    },
    {
      id: '3',
      content: 'New blog post is live! Check out our latest insights on social media...',
      platform: 'instagram',
      scheduledFor: '2024-01-15T16:00:00Z',
      status: 'draft'
    }
  ]

  const platformIcons = {
    twitter: Twitter,
    linkedin: Linkedin,
    instagram: Instagram
  }

  const statusColors = {
    scheduled: 'text-blue-400 bg-blue-400/10',
    published: 'text-green-400 bg-green-400/10',
    draft: 'text-yellow-400 bg-yellow-400/10'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text mb-2">Dashboard</h1>
        <p className="text-dark-textSecondary">Welcome back! Here's what's happening with your content.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-dark-textSecondary">{stat.label}</p>
                  <p className="text-2xl font-bold text-dark-text mt-1">{stat.value}</p>
                  <p className={clsx('text-sm mt-1', stat.color)}>{stat.change}</p>
                </div>
                <div className={clsx('p-3 rounded-lg bg-opacity-10', stat.color.replace('text-', 'bg-'))}>
                  <Icon className={clsx('w-6 h-6', stat.color)} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Posts */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-text">Recent Posts</h2>
              <button className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1">
                <span>View All</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              {recentPosts.map((post) => {
                const PlatformIcon = platformIcons[post.platform]
                return (
                  <div key={post.id} className="flex items-start space-x-4 p-4 bg-dark-bg rounded-lg">
                    <div className="p-2 bg-dark-card rounded-lg">
                      <PlatformIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-dark-text text-sm line-clamp-2 mb-2">{post.content}</p>
                      <div className="flex items-center space-x-4 text-xs">
                        <span className={clsx('px-2 py-1 rounded-full', statusColors[post.status])}>
                          {post.status}
                        </span>
                        <span className="text-dark-textSecondary flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(post.scheduledFor).toLocaleDateString()}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full p-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:opacity-90 transition-opacity">
                <div className="flex items-center space-x-3">
                  <Zap className="w-5 h-5" />
                  <span className="font-medium">Generate Content</span>
                </div>
              </button>
              <button className="w-full p-4 bg-dark-card border border-dark-border rounded-lg hover:bg-dark-border transition-colors text-left">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-dark-text font-medium">Schedule Post</span>
                </div>
              </button>
              <button className="w-full p-4 bg-dark-card border border-dark-border rounded-lg hover:bg-dark-border transition-colors text-left">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className="text-dark-text font-medium">View Analytics</span>
                </div>
              </button>
            </div>
          </div>

          {/* Brand Overview */}
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Active Brand</h3>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <p className="font-medium text-dark-text">Personal Brand</p>
                <p className="text-sm text-dark-textSecondary">Professional, Friendly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
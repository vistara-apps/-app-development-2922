import React from 'react'
import { useContent } from '../context/ContentContext'
import { Calendar, TrendingUp, Users, Zap } from 'lucide-react'
import PostPreview from './PostPreview'

const Dashboard = () => {
  const { posts, brands } = useContent()

  const stats = [
    {
      title: 'Posts Scheduled',
      value: posts.filter(p => p.status === 'scheduled').length,
      icon: Calendar,
      change: '+12%',
      positive: true
    },
    {
      title: 'AI Credits Used',
      value: '847',
      icon: Zap,
      change: '+8%',
      positive: true
    },
    {
      title: 'Engagement Rate',
      value: '4.2%',
      icon: TrendingUp,
      change: '+0.5%',
      positive: true
    },
    {
      title: 'Active Brands',
      value: brands.length,
      icon: Users,
      change: '0',
      positive: null
    }
  ]

  const recentPosts = posts.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
        <p className="text-lg opacity-90">
          Ready to create amazing content? You have 3 scheduled posts and 2 drafts waiting.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-dark-surface rounded-lg p-6 border border-dark-border">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary bg-opacity-20 rounded-md">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                {stat.change !== '0' && (
                  <span className={`text-sm font-medium ${
                    stat.positive ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {stat.change}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-dark-text mb-1">{stat.value}</h3>
              <p className="text-dark-textSecondary">{stat.title}</p>
            </div>
          )
        })}
      </div>

      {/* Recent Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h2 className="text-xl font-semibold text-dark-text mb-4">Recent Posts</h2>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <PostPreview key={post.id} post={post} compact />
            ))}
          </div>
        </div>

        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h2 className="text-xl font-semibold text-dark-text mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full p-4 text-left bg-dark-bg rounded-md border border-dark-border hover:border-primary transition-colors duration-200">
              <h3 className="font-medium text-dark-text">Generate Content Ideas</h3>
              <p className="text-sm text-dark-textSecondary mt-1">Get AI-powered suggestions for your next post</p>
            </button>
            <button className="w-full p-4 text-left bg-dark-bg rounded-md border border-dark-border hover:border-primary transition-colors duration-200">
              <h3 className="font-medium text-dark-text">Schedule Post</h3>
              <p className="text-sm text-dark-textSecondary mt-1">Plan your content calendar for the week</p>
            </button>
            <button className="w-full p-4 text-left bg-dark-bg rounded-md border border-dark-border hover:border-primary transition-colors duration-200">
              <h3 className="font-medium text-dark-text">Brand Analysis</h3>
              <p className="text-sm text-dark-textSecondary mt-1">Review your brand consistency score</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
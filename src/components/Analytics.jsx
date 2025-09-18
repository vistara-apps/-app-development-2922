import React from 'react'
import { 
  TrendingUp, 
  Users, 
  Heart, 
  MessageCircle,
  Share,
  Eye,
  BarChart3,
  Calendar
} from 'lucide-react'

export default function Analytics() {
  const metrics = [
    {
      label: 'Total Reach',
      value: '12.5K',
      change: '+15.3%',
      icon: Eye,
      color: 'text-blue-400'
    },
    {
      label: 'Engagement Rate',
      value: '4.2%',
      change: '+0.8%',
      icon: Heart,
      color: 'text-red-400'
    },
    {
      label: 'Comments',
      value: '324',
      change: '+22.1%',
      icon: MessageCircle,
      color: 'text-green-400'
    },
    {
      label: 'Shares',
      value: '156',
      change: '+18.5%',
      icon: Share,
      color: 'text-purple-400'
    }
  ]

  const topPosts = [
    {
      content: 'Just launched our new feature! 🚀 Excited to see how it helps creators...',
      platform: 'twitter',
      engagement: 89,
      reach: '2.1K'
    },
    {
      content: 'Behind the scenes of content creation process. Here\'s what we learned...',
      platform: 'linkedin',
      engagement: 76,
      reach: '1.8K'
    },
    {
      content: 'New blog post is live! Check out our latest insights on social media...',
      platform: 'instagram',
      engagement: 65,
      reach: '1.5K'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text mb-2">Analytics</h1>
        <p className="text-dark-textSecondary">Track your content performance and audience engagement.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-dark-textSecondary">{metric.label}</p>
                  <p className="text-2xl font-bold text-dark-text mt-1">{metric.value}</p>
                  <p className={`text-sm mt-1 ${metric.color}`}>{metric.change}</p>
                </div>
                <div className={`p-3 rounded-lg bg-opacity-10 ${metric.color.replace('text-', 'bg-')}`}>
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Engagement Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-text">Engagement Trends</h2>
            <select className="px-3 py-1 bg-dark-card border border-dark-border rounded text-dark-text text-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          
          <div className="h-64 flex items-end justify-between space-x-2">
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-primary rounded-t"
                  style={{ height: `${Math.random() * 150 + 50}px` }}
                />
                <span className="text-xs text-dark-textSecondary mt-2">
                  {new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en', { weekday: 'short' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Posts */}
        <div className="card">
          <h2 className="text-xl font-semibold text-dark-text mb-6">Top Performing Posts</h2>
          
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div key={index} className="p-4 bg-dark-bg rounded-lg">
                <p className="text-dark-text text-sm line-clamp-2 mb-3">{post.content}</p>
                
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-4">
                    <span className="text-dark-textSecondary capitalize">{post.platform}</span>
                    <span className="text-green-400">{post.engagement}% engagement</span>
                  </div>
                  <span className="text-dark-textSecondary">{post.reach} reach</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Breakdown */}
      <div className="card">
        <h2 className="text-xl font-semibold text-dark-text mb-6">Platform Performance</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Twitter', 'Instagram', 'LinkedIn'].map((platform, index) => (
            <div key={platform} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-dark-text mb-2">{platform}</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-dark-textSecondary">Posts</span>
                  <span className="text-dark-text">{8 + index * 3}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-textSecondary">Avg. Engagement</span>
                  <span className="text-dark-text">{3.2 + index * 0.5}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark-textSecondary">Total Reach</span>
                  <span className="text-dark-text">{2.1 + index * 0.8}K</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
import React from 'react'
import { Link } from 'react-router-dom'
import { 
  PenTool, 
  Calendar, 
  TrendingUp, 
  Users, 
  Clock,
  BarChart3,
  Plus,
  ChevronRight
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { posts, brands, aiCredits, activeBrandData } = useApp()

  const stats = [
    {
      name: 'Posts Scheduled',
      value: posts.filter(p => p.status === 'scheduled').length,
      icon: Calendar,
      color: 'text-blue-600'
    },
    {
      name: 'AI Credits Left',
      value: aiCredits,
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      name: 'Active Brands',
      value: brands.length,
      icon: Users,
      color: 'text-purple-600'
    },
    {
      name: 'Posts This Week',
      value: 12,
      icon: BarChart3,
      color: 'text-orange-600'
    }
  ]

  const recentPosts = posts.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">
            Welcome back! 👋
          </h1>
          <p className="text-textSecondary mt-1">
            Let's create amazing content for {activeBrandData?.name || 'your brand'}
          </p>
        </div>
        <Link to="/create" className="btn-primary flex items-center gap-2 w-fit">
          <Plus className="w-4 h-4" />
          Create Content
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-textSecondary">{stat.name}</p>
                <p className="text-2xl font-bold text-textPrimary mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-md bg-gray-50 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-textPrimary">Recent Posts</h2>
            <Link to="/scheduled" className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1">
              View all
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.postId} className="flex items-start gap-3 p-3 bg-gray-50 rounded-md">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-textPrimary line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-textSecondary capitalize">{post.platform}</span>
                    <span className="text-xs text-textSecondary">•</span>
                    <span className="text-xs text-textSecondary flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(post.scheduledTime).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-lg font-semibold text-textPrimary mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/create" className="flex items-center gap-3 p-3 border border-gray-200 rounded-md hover:border-primary hover:bg-primary/5 transition-colors">
              <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center">
                <PenTool className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-textPrimary">Generate Content Ideas</h3>
                <p className="text-xs text-textSecondary">Get AI-powered content suggestions</p>
              </div>
            </Link>
            
            <Link to="/brands" className="flex items-center gap-3 p-3 border border-gray-200 rounded-md hover:border-primary hover:bg-primary/5 transition-colors">
              <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
                <Users className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-textPrimary">Manage Brand</h3>
                <p className="text-xs text-textSecondary">Update brand guidelines and tone</p>
              </div>
            </Link>

            <Link to="/scheduled" className="flex items-center gap-3 p-3 border border-gray-200 rounded-md hover:border-primary hover:bg-primary/5 transition-colors">
              <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
                <Calendar className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-textPrimary">Schedule Posts</h3>
                <p className="text-xs text-textSecondary">Plan your content calendar</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
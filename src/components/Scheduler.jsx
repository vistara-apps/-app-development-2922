import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { 
  Calendar, 
  Clock, 
  Send, 
  Edit3, 
  Trash2,
  Twitter,
  Instagram,
  Linkedin,
  Plus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { clsx } from 'clsx'

export default function Scheduler() {
  const { state, dispatch } = useApp()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('month') // 'month' | 'week' | 'day'
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showScheduleForm, setShowScheduleForm] = useState(false)

  const platformIcons = {
    twitter: Twitter,
    linkedin: Linkedin,
    instagram: Instagram
  }

  const statusColors = {
    scheduled: 'bg-blue-500',
    published: 'bg-green-500',
    failed: 'bg-red-500',
    draft: 'bg-yellow-500'
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startDay = firstDay.getDay()

    const days = []
    
    // Previous month's trailing days
    for (let i = startDay - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i)
      days.push({ date: prevDate, isCurrentMonth: false })
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ date: new Date(year, month, day), isCurrentMonth: true })
    }

    // Next month's leading days
    const remainingSlots = 42 - days.length
    for (let day = 1; day <= remainingSlots; day++) {
      days.push({ date: new Date(year, month + 1, day), isCurrentMonth: false })
    }

    return days
  }

  const getPostsForDate = (date) => {
    return state.posts.filter(post => {
      if (!post.scheduledTime) return false
      const postDate = new Date(post.scheduledTime)
      return postDate.toDateString() === date.toDateString()
    })
  }

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text mb-2">Content Scheduler</h1>
          <p className="text-dark-textSecondary">Plan and schedule your social media content across platforms.</p>
        </div>
        <button
          onClick={() => setShowScheduleForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Post</span>
        </button>
      </div>

      {/* Calendar Controls */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-dark-bg rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-dark-textSecondary" />
            </button>
            <h2 className="text-xl font-semibold text-dark-text">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-dark-bg rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-dark-textSecondary" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {['month', 'week', 'day'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={clsx(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  viewMode === mode
                    ? 'bg-primary text-white'
                    : 'text-dark-textSecondary hover:text-dark-text hover:bg-dark-bg'
                )}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Day headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-3 text-center text-sm font-medium text-dark-textSecondary">
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {days.map((day, index) => {
            const dayPosts = getPostsForDate(day.date)
            const isToday = day.date.toDateString() === new Date().toDateString()
            const isSelected = day.date.toDateString() === selectedDate.toDateString()

            return (
              <div
                key={index}
                onClick={() => setSelectedDate(day.date)}
                className={clsx(
                  'p-2 min-h-[100px] border border-dark-border cursor-pointer transition-colors',
                  day.isCurrentMonth ? 'bg-dark-surface' : 'bg-dark-bg',
                  isSelected && 'ring-2 ring-primary',
                  isToday && 'bg-primary/5',
                  'hover:bg-dark-card'
                )}
              >
                <div className={clsx(
                  'text-sm font-medium mb-2',
                  day.isCurrentMonth ? 'text-dark-text' : 'text-dark-textSecondary',
                  isToday && 'text-primary'
                )}>
                  {day.date.getDate()}
                </div>

                {/* Posts for this day */}
                <div className="space-y-1">
                  {dayPosts.slice(0, 3).map(post => {
                    const PlatformIcon = platformIcons[post.platform]
                    return (
                      <div
                        key={post.id}
                        className="flex items-center space-x-1 p-1 bg-dark-card rounded text-xs"
                      >
                        <div className={clsx('w-2 h-2 rounded-full', statusColors[post.status])} />
                        <PlatformIcon className="w-3 h-3 text-primary" />
                        <span className="text-dark-text truncate">{post.content.slice(0, 20)}...</span>
                      </div>
                    )
                  })}
                  {dayPosts.length > 3 && (
                    <div className="text-xs text-dark-textSecondary text-center">
                      +{dayPosts.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Scheduled Posts List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text mb-4">
              Posts for {selectedDate.toLocaleDateString()}
            </h3>
            
            <div className="space-y-4">
              {getPostsForDate(selectedDate).length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-dark-textSecondary mx-auto mb-4" />
                  <p className="text-dark-textSecondary">No posts scheduled for this date</p>
                </div>
              ) : (
                getPostsForDate(selectedDate).map(post => {
                  const PlatformIcon = platformIcons[post.platform]
                  const brand = state.brands.find(b => b.id === post.brandId)
                  
                  return (
                    <div key={post.id} className="flex items-start space-x-4 p-4 bg-dark-bg rounded-lg">
                      <div className="flex-shrink-0">
                        <div className="p-2 bg-dark-card rounded-lg">
                          <PlatformIcon className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={clsx(
                            'px-2 py-1 text-xs rounded-full',
                            post.status === 'scheduled' && 'bg-blue-500/10 text-blue-400',
                            post.status === 'published' && 'bg-green-500/10 text-green-400',
                            post.status === 'draft' && 'bg-yellow-500/10 text-yellow-400',
                            post.status === 'failed' && 'bg-red-500/10 text-red-400'
                          )}>
                            {post.status}
                          </span>
                          {brand && (
                            <span className="text-xs text-dark-textSecondary">{brand.name}</span>
                          )}
                          <span className="text-xs text-dark-textSecondary">
                            {new Date(post.scheduledTime).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                        
                        <p className="text-dark-text text-sm line-clamp-3 mb-3">{post.content}</p>
                        
                        <div className="flex items-center space-x-2">
                          <button className="p-1 text-dark-textSecondary hover:text-dark-text transition-colors">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-red-400 hover:text-red-300 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                          {post.status === 'draft' && (
                            <button className="px-3 py-1 bg-primary text-white rounded text-xs hover:bg-primary/90 transition-colors">
                              Schedule
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text mb-4">This Month</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-dark-textSecondary">Scheduled</span>
                <span className="text-dark-text font-medium">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-textSecondary">Published</span>
                <span className="text-dark-text font-medium">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-textSecondary">Drafts</span>
                <span className="text-dark-text font-medium">5</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Platform Distribution</h3>
            <div className="space-y-3">
              {Object.entries(platformIcons).map(([platform, Icon]) => (
                <div key={platform} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-dark-textSecondary capitalize">{platform}</span>
                  </div>
                  <span className="text-dark-text font-medium">
                    {state.posts.filter(p => p.platform === platform).length}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
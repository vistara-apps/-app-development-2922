import React, { useState } from 'react'
import { useContent } from '../context/ContentContext'
import { Calendar, Clock, Twitter, Instagram, Linkedin, Facebook, Plus } from 'lucide-react'
import PostPreview from './PostPreview'

const Scheduler = () => {
  const { posts, updatePost } = useContent()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState('week') // 'week' or 'month'

  // Get posts for selected date range
  const getPostsForDate = (date) => {
    const dayStart = new Date(date)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(date)
    dayEnd.setHours(23, 59, 59, 999)

    return posts.filter(post => {
      const postDate = new Date(post.scheduledTime)
      return postDate >= dayStart && postDate <= dayEnd
    })
  }

  // Generate week view dates
  const getWeekDates = () => {
    const week = []
    const startOfWeek = new Date(selectedDate)
    startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay())

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      week.push(date)
    }
    return week
  }

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'twitter': return Twitter
      case 'instagram': return Instagram
      case 'linkedin': return Linkedin
      case 'facebook': return Facebook
      default: return Calendar
    }
  }

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'twitter': return 'bg-blue-500'
      case 'instagram': return 'bg-pink-500'
      case 'linkedin': return 'bg-blue-600'
      case 'facebook': return 'bg-blue-700'
      default: return 'bg-gray-500'
    }
  }

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const weekDates = getWeekDates()
  const today = new Date()

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary bg-opacity-20 rounded-md">
            <Calendar className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-dark-text">Content Scheduler</h1>
            <p className="text-dark-textSecondary">Plan and manage your content calendar</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex bg-dark-surface border border-dark-border rounded-md">
            <button
              onClick={() => setView('week')}
              className={`px-4 py-2 text-sm font-medium rounded-l-md transition-colors duration-200 ${
                view === 'week' 
                  ? 'bg-primary text-white' 
                  : 'text-dark-textSecondary hover:text-dark-text'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-4 py-2 text-sm font-medium rounded-r-md transition-colors duration-200 ${
                view === 'month' 
                  ? 'bg-primary text-white' 
                  : 'text-dark-textSecondary hover:text-dark-text'
              }`}
            >
              Month
            </button>
          </div>
          
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => {
              const newDate = new Date(selectedDate)
              newDate.setDate(selectedDate.getDate() - 7)
              setSelectedDate(newDate)
            }}
            className="px-4 py-2 text-dark-textSecondary hover:text-dark-text transition-colors duration-200"
          >
            ← Previous
          </button>
          
          <h2 className="text-lg font-semibold text-dark-text">
            {selectedDate.toLocaleDateString('en-US', { 
              month: 'long', 
              year: 'numeric' 
            })}
          </h2>
          
          <button
            onClick={() => {
              const newDate = new Date(selectedDate)
              newDate.setDate(selectedDate.getDate() + 7)
              setSelectedDate(newDate)
            }}
            className="px-4 py-2 text-dark-textSecondary hover:text-dark-text transition-colors duration-200"
          >
            Next →
          </button>
        </div>

        {/* Week View */}
        <div className="grid grid-cols-7 gap-4">
          {weekDates.map((date, index) => {
            const dayPosts = getPostsForDate(date)
            const isToday = date.toDateString() === today.toDateString()
            const isPast = date < today && !isToday
            
            return (
              <div key={index} className="space-y-3">
                {/* Day Header */}
                <div className="text-center">
                  <div className="text-xs font-medium text-dark-textSecondary mb-1">
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                  <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-sm font-medium ${
                    isToday 
                      ? 'bg-primary text-white' 
                      : isPast
                      ? 'text-dark-textSecondary'
                      : 'text-dark-text hover:bg-dark-border'
                  }`}>
                    {date.getDate()}
                  </div>
                </div>

                {/* Posts for this day */}
                <div className="space-y-2 min-h-[200px]">
                  {dayPosts.map((post) => {
                    const Icon = getPlatformIcon(post.platform)
                    return (
                      <div
                        key={post.id}
                        className="bg-dark-bg rounded-md p-3 border border-dark-border hover:border-primary transition-colors duration-200 cursor-pointer"
                        onClick={() => {
                          // Handle post click - could open edit modal
                        }}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          <div className={`w-4 h-4 rounded-full ${getPlatformColor(post.platform)} flex items-center justify-center`}>
                            <Icon className="w-2.5 h-2.5 text-white" />
                          </div>
                          <span className="text-xs text-dark-textSecondary">
                            {formatTime(post.scheduledTime)}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            post.status === 'scheduled' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {post.status}
                          </span>
                        </div>
                        <p className="text-sm text-dark-text line-clamp-3">
                          {post.content}
                        </p>
                      </div>
                    )
                  })}
                  
                  {/* Add post slot */}
                  <button className="w-full h-12 border-2 border-dashed border-dark-border rounded-md flex items-center justify-center text-dark-textSecondary hover:border-primary hover:text-primary transition-colors duration-200">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upcoming Posts Summary */}
      <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
        <h2 className="text-lg font-semibold text-dark-text mb-4">Upcoming Posts</h2>
        <div className="space-y-4">
          {posts
            .filter(post => new Date(post.scheduledTime) > new Date())
            .sort((a, b) => new Date(a.scheduledTime) - new Date(b.scheduledTime))
            .slice(0, 5)
            .map((post) => (
              <PostPreview key={post.id} post={post} />
            ))}
        </div>
        
        {posts.filter(post => new Date(post.scheduledTime) > new Date()).length === 0 && (
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-dark-textSecondary mx-auto mb-3" />
            <p className="text-dark-textSecondary">No upcoming posts scheduled</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Scheduler
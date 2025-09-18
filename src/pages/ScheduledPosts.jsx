import React, { useState } from 'react'
import { Calendar, Clock, Edit3, Trash2, ExternalLink } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format } from 'date-fns'

export default function ScheduledPosts() {
  const { posts, dispatch } = useApp()
  const [filter, setFilter] = useState('all')

  const filteredPosts = posts.filter(post => {
    if (filter === 'all') return true
    return post.platform === filter
  })

  const platforms = ['all', 'twitter', 'instagram', 'linkedin', 'facebook']

  const handleDeletePost = (postId) => {
    dispatch({ type: 'DELETE_POST', payload: postId })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'published': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-gray-100 text-gray-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'twitter': return 'bg-blue-500'
      case 'instagram': return 'bg-pink-500'
      case 'linkedin': return 'bg-blue-700'
      case 'facebook': return 'bg-blue-600'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">Scheduled Posts</h1>
          <p className="text-textSecondary mt-1">
            Manage your upcoming and published content
          </p>
        </div>

        {/* Platform Filter */}
        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <button
              key={platform}
              onClick={() => setFilter(platform)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                filter === platform
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
              }`}
            >
              {platform === 'all' ? 'All Platforms' : platform}
            </button>
          ))}
        </div>
      </div>

      {/* Posts List */}
      {filteredPosts.length === 0 ? (
        <div className="card text-center py-12">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-textPrimary mb-2">No posts found</h3>
          <p className="text-textSecondary">
            {filter === 'all' 
              ? "You haven't scheduled any posts yet." 
              : `No posts scheduled for ${filter}.`
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div key={post.postId} className="card">
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-3 h-3 ${getPlatformColor(post.platform)} rounded-full mt-2 flex-shrink-0`} />
                    <div className="flex-1">
                      <p className="text-textPrimary line-clamp-3">{post.content}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-textSecondary">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{format(new Date(post.scheduledTime), 'MMM dd, yyyy')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{format(new Date(post.scheduledTime), 'hh:mm a')}</span>
                    </div>
                    <span className="capitalize">{post.platform}</span>
                    {post.aiGenerated && (
                      <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                        AI Generated
                      </span>
                    )}
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                    {post.status}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 text-textSecondary hover:text-primary transition-colors"
                      title="Edit post"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => handleDeletePost(post.postId)}
                      className="p-2 text-textSecondary hover:text-red-500 transition-colors"
                      title="Delete post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {post.status === 'published' && (
                      <button
                        className="p-2 text-textSecondary hover:text-blue-500 transition-colors"
                        title="View on platform"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      {filteredPosts.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {posts.filter(p => p.status === 'scheduled').length}
              </p>
              <p className="text-sm text-textSecondary">Scheduled</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {posts.filter(p => p.status === 'published').length}
              </p>
              <p className="text-sm text-textSecondary">Published</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-600">
                {posts.filter(p => p.status === 'draft').length}
              </p>
              <p className="text-sm text-textSecondary">Drafts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {posts.filter(p => p.aiGenerated).length}
              </p>
              <p className="text-sm text-textSecondary">AI Generated</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
import React from 'react'
import { Twitter, Instagram, Linkedin, Facebook, Clock, Edit3, Trash2 } from 'lucide-react'
import { useContent } from '../context/ContentContext'

const PostPreview = ({ post, compact = false }) => {
  const { updatePost, deletePost } = useContent()

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'twitter': return Twitter
      case 'instagram': return Instagram
      case 'linkedin': return Linkedin
      case 'facebook': return Facebook
      default: return Twitter
    }
  }

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'twitter': return 'text-blue-400'
      case 'instagram': return 'text-pink-400'
      case 'linkedin': return 'text-blue-500'
      case 'facebook': return 'text-blue-600'
      default: return 'text-gray-400'
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-green-100 text-green-700'
      case 'draft': return 'bg-yellow-100 text-yellow-700'
      case 'published': return 'bg-blue-100 text-blue-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const Icon = getPlatformIcon(post.platform)

  if (compact) {
    return (
      <div className="flex items-start space-x-3 p-3 bg-dark-bg rounded-md border border-dark-border">
        <div className={`mt-1 ${getPlatformColor(post.platform)}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-dark-text line-clamp-2 mb-1">
            {post.content}
          </p>
          <div className="flex items-center space-x-2 text-xs text-dark-textSecondary">
            <Clock className="w-3 h-3" />
            <span>{formatDate(post.scheduledTime)}</span>
            <span className={`px-2 py-0.5 rounded-full ${getStatusColor(post.status)}`}>
              {post.status}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-dark-bg rounded-md p-4 border border-dark-border">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`${getPlatformColor(post.platform)}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-dark-text capitalize">
                {post.platform}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(post.status)}`}>
                {post.status}
              </span>
              {post.aiGenerated && (
                <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700">
                  AI Generated
                </span>
              )}
            </div>
            <div className="flex items-center space-x-1 text-xs text-dark-textSecondary mt-1">
              <Clock className="w-3 h-3" />
              <span>{formatDate(post.scheduledTime)}</span>
            </div>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => {
              // Handle edit - could open modal or navigate to edit page
              console.log('Edit post:', post.id)
            }}
            className="p-1 hover:bg-dark-border rounded transition-colors duration-200"
          >
            <Edit3 className="w-4 h-4 text-dark-textSecondary" />
          </button>
          <button
            onClick={() => deletePost(post.id)}
            className="p-1 hover:bg-dark-border rounded transition-colors duration-200"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
          </button>
        </div>
      </div>

      <p className="text-dark-text text-sm leading-relaxed mb-3">
        {post.content}
      </p>

      <div className="flex items-center justify-between text-xs text-dark-textSecondary">
        <span>{post.content.length} characters</span>
        {post.status === 'scheduled' && (
          <button
            onClick={() => updatePost(post.id, { status: 'draft' })}
            className="text-primary hover:underline"
          >
            Unschedule
          </button>
        )}
      </div>
    </div>
  )
}

export default PostPreview
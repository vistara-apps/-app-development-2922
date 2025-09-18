import React from 'react'
import { Twitter, Instagram, Linkedin, Facebook, Heart, MessageCircle, Repeat2, Share } from 'lucide-react'

export default function PostPreview({ content, platform, brand }) {
  if (!content) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Preview</h3>
        <div className="flex items-center justify-center h-48 bg-gray-50 rounded-md">
          <p className="text-textSecondary">Generate content to see preview</p>
        </div>
      </div>
    )
  }

  const platformConfigs = {
    twitter: {
      icon: Twitter,
      name: 'Twitter',
      bgColor: 'bg-blue-500',
      handle: '@yourhandle'
    },
    instagram: {
      icon: Instagram,
      name: 'Instagram',
      bgColor: 'bg-pink-500',
      handle: '@yourhandle'
    },
    linkedin: {
      icon: Linkedin,
      name: 'LinkedIn',
      bgColor: 'bg-blue-700',
      handle: 'Your Name'
    },
    facebook: {
      icon: Facebook,
      name: 'Facebook',
      bgColor: 'bg-blue-600',
      handle: 'Your Page'
    }
  }

  const config = platformConfigs[platform] || platformConfigs.twitter
  const PlatformIcon = config.icon

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <PlatformIcon className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-textPrimary">Preview - {config.name}</h3>
      </div>

      <div className="border border-gray-200 rounded-lg p-4 bg-white">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-10 h-10 ${config.bgColor} rounded-full flex items-center justify-center`}>
            <span className="text-white text-sm font-medium">
              {brand?.name?.[0] || 'B'}
            </span>
          </div>
          <div>
            <p className="font-medium text-textPrimary">{brand?.name || 'Your Brand'}</p>
            <p className="text-sm text-textSecondary">{config.handle} • now</p>
          </div>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <p className="text-textPrimary whitespace-pre-wrap">{content}</p>
        </div>

        {/* Post Actions */}
        <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
          <button className="flex items-center gap-2 text-textSecondary hover:text-red-500 transition-colors">
            <Heart className="w-4 h-4" />
            <span className="text-sm">Like</span>
          </button>
          <button className="flex items-center gap-2 text-textSecondary hover:text-blue-500 transition-colors">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">Comment</span>
          </button>
          <button className="flex items-center gap-2 text-textSecondary hover:text-green-500 transition-colors">
            <Repeat2 className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
          <button className="flex items-center gap-2 text-textSecondary hover:text-purple-500 transition-colors ml-auto">
            <Share className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Character count for Twitter */}
      {platform === 'twitter' && (
        <div className="mt-3 flex justify-between items-center text-sm">
          <span className="text-textSecondary">
            Character count: {content.length}/280
          </span>
          {content.length > 280 && (
            <span className="text-red-500 font-medium">Too long!</span>
          )}
        </div>
      )}
    </div>
  )
}
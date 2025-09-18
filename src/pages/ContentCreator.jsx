import React, { useState } from 'react'
import { Sparkles, Send, Copy, RefreshCw, Image, Calendar } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AIContentGenerator from '../components/AIContentGenerator'
import PostPreview from '../components/PostPreview'
import SchedulerModal from '../components/SchedulerModal'

export default function ContentCreator() {
  const { activeBrandData, dispatch } = useApp()
  const [generatedContent, setGeneratedContent] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('twitter')
  const [showScheduler, setShowScheduler] = useState(false)
  const [visualSuggestions, setVisualSuggestions] = useState([])

  const platforms = [
    { id: 'twitter', name: 'Twitter', color: 'bg-blue-500' },
    { id: 'instagram', name: 'Instagram', color: 'bg-pink-500' },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-700' },
    { id: 'facebook', name: 'Facebook', color: 'bg-blue-600' }
  ]

  const handleContentGenerated = (content, visuals) => {
    setGeneratedContent(content)
    setVisualSuggestions(visuals || [])
  }

  const handleSchedulePost = (scheduledTime) => {
    const newPost = {
      postId: `post-${Date.now()}`,
      brandId: activeBrandData?.brandId || 'brand-1',
      userId: 'user-1',
      content: generatedContent,
      platform: selectedPlatform,
      scheduledTime: scheduledTime.toISOString(),
      status: 'scheduled',
      aiGenerated: true
    }

    dispatch({ type: 'ADD_POST', payload: newPost })
    setShowScheduler(false)
    setGeneratedContent('')
    setVisualSuggestions([])
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">Content Creator</h1>
          <p className="text-textSecondary mt-1">
            Generate engaging content for {activeBrandData?.name || 'your brand'}
          </p>
        </div>
        
        {/* Platform Selection */}
        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPlatform === platform.id
                  ? `${platform.color} text-white`
                  : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
              }`}
            >
              {platform.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Generation */}
        <div className="space-y-6">
          <AIContentGenerator 
            platform={selectedPlatform}
            onContentGenerated={handleContentGenerated}
          />

          {/* Visual Suggestions */}
          {visualSuggestions.length > 0 && (
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Image className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-textPrimary">Visual Suggestions</h3>
              </div>
              <div className="space-y-3">
                {visualSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-md">
                    <p className="text-sm text-textPrimary">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Preview & Actions */}
        <div className="space-y-6">
          <PostPreview 
            content={generatedContent}
            platform={selectedPlatform}
            brand={activeBrandData}
          />

          {/* Actions */}
          {generatedContent && (
            <div className="card">
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Actions</h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowScheduler(true)}
                  className="btn-primary flex items-center gap-2 justify-center"
                >
                  <Calendar className="w-4 h-4" />
                  Schedule Post
                </button>
                
                <button
                  onClick={() => navigator.clipboard.writeText(generatedContent)}
                  className="btn-secondary flex items-center gap-2 justify-center"
                >
                  <Copy className="w-4 h-4" />
                  Copy Content
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scheduler Modal */}
      {showScheduler && (
        <SchedulerModal
          onSchedule={handleSchedulePost}
          onClose={() => setShowScheduler(false)}
        />
      )}
    </div>
  )
}
import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { 
  Sparkles, 
  Send, 
  RefreshCw, 
  Copy, 
  Check,
  Twitter,
  Instagram,
  Linkedin,
  Wand2
} from 'lucide-react'
import { clsx } from 'clsx'

export default function ContentGenerator() {
  const { state, dispatch } = useApp()
  const [prompt, setPrompt] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('twitter')
  const [selectedBrand, setSelectedBrand] = useState(state.brands[0]?.id || '')
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const platforms = [
    { id: 'twitter', name: 'Twitter', icon: Twitter, limit: 280 },
    { id: 'instagram', name: 'Instagram', icon: Instagram, limit: 2200 },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, limit: 1300 }
  ]

  const contentTypes = [
    { id: 'post', name: 'Social Post', description: 'Engaging social media post' },
    { id: 'story', name: 'Story', description: 'Short-form story content' },
    { id: 'thread', name: 'Thread', description: 'Multi-part thread series' },
    { id: 'caption', name: 'Caption', description: 'Image/video caption' }
  ]

  const [selectedContentType, setSelectedContentType] = useState('post')

  const generateContent = async () => {
    if (!prompt.trim() || state.aiCredits <= 0) return

    setIsGenerating(true)
    dispatch({ type: 'USE_AI_CREDITS', payload: 1 })

    try {
      // Simulate AI generation (replace with actual OpenAI API call)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const brand = state.brands.find(b => b.id === selectedBrand)
      const platform = platforms.find(p => p.id === selectedPlatform)
      
      const mockContent = generateMockContent(prompt, brand, platform, selectedContentType)
      setGeneratedContent(mockContent)
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate content' })
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMockContent = (prompt, brand, platform, contentType) => {
    const toneWords = brand?.toneKeywords || ['professional', 'engaging']
    const tone = toneWords.join(', ')
    
    const examples = {
      twitter: `🚀 Just discovered an amazing insight about ${prompt}! 

Here's what changed my perspective:

✨ The key is consistency
💡 Small steps lead to big results
🎯 Focus on what truly matters

What's your experience with this? Drop a comment below! 👇

#${prompt.replace(/\s+/g, '')} #SocialMedia #Growth`,

      instagram: `${prompt} - here's what I've learned 📸

Swipe to see the full story ➡️

After months of research and testing, I've discovered that the secret isn't in complex strategies, but in understanding the fundamentals.

Here are my top 3 takeaways:

1️⃣ Authenticity beats perfection every time
2️⃣ Consistency creates compound results  
3️⃣ Community over followers

Tag someone who needs to see this! 👥

#${prompt.replace(/\s+/g, '')} #ContentCreator #SocialMediaTips #Growth`,

      linkedin: `The truth about ${prompt} that nobody talks about:

After working with hundreds of creators and analyzing thousands of posts, I've noticed a pattern that most people miss.

Here's what the data reveals:

→ 67% of successful content follows this framework
→ The timing matters less than you think
→ Engagement comes from genuine value, not tricks

The key insight? ${tone} content performs 3x better when it:
• Addresses real problems
• Provides actionable solutions
• Builds genuine connections

What's been your experience with this approach?

#${prompt.replace(/\s+/g, '')} #ContentStrategy #SocialMedia #ProfessionalGrowth`
    }

    return examples[platform.id] || examples.twitter
  }

  const copyContent = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy content:', error)
    }
  }

  const saveAsDraft = () => {
    const newPost = {
      id: Date.now().toString(),
      brandId: selectedBrand,
      userId: state.user.id,
      content: generatedContent,
      platform: selectedPlatform,
      scheduledTime: null,
      status: 'draft',
      aiGenerated: true,
      createdAt: new Date().toISOString()
    }

    dispatch({ type: 'ADD_POST', payload: newPost })
    
    // Show success feedback
    dispatch({ type: 'SET_ERROR', payload: null })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text mb-2">AI Content Generator</h1>
        <p className="text-dark-textSecondary">Create engaging social media content with AI assistance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-dark-text mb-4">Content Settings</h2>
            
            {/* Brand Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-dark-text mb-2">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="input-field"
              >
                {state.brands.map(brand => (
                  <option key={brand.id} value={brand.id}>{brand.name}</option>
                ))}
              </select>
            </div>

            {/* Platform Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-dark-text mb-2">Platform</label>
              <div className="grid grid-cols-3 gap-2">
                {platforms.map(platform => {
                  const Icon = platform.icon
                  return (
                    <button
                      key={platform.id}
                      onClick={() => setSelectedPlatform(platform.id)}
                      className={clsx(
                        'p-3 rounded-lg border transition-colors',
                        selectedPlatform === platform.id
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-dark-border bg-dark-card text-dark-textSecondary hover:text-dark-text'
                      )}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1" />
                      <div className="text-xs font-medium">{platform.name}</div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Content Type */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-dark-text mb-2">Content Type</label>
              <select
                value={selectedContentType}
                onChange={(e) => setSelectedContentType(e.target.value)}
                className="input-field"
              >
                {contentTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name} - {type.description}</option>
                ))}
              </select>
            </div>

            {/* Prompt Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-dark-text mb-2">Content Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to create content about... (e.g., 'productivity tips for remote workers', 'launch announcement for new feature')"
                className="input-field h-32 resize-none"
              />
              <p className="text-xs text-dark-textSecondary mt-2">
                Be specific about your topic, target audience, and desired tone.
              </p>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateContent}
              disabled={!prompt.trim() || isGenerating || state.aiCredits <= 0}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Content ({state.aiCredits} credits)</span>
                </>
              )}
            </button>
          </div>

          {/* AI Tips */}
          <div className="card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <div className="flex items-start space-x-3">
              <Wand2 className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h3 className="font-medium text-dark-text mb-2">AI Tips</h3>
                <ul className="text-sm text-dark-textSecondary space-y-1">
                  <li>• Be specific about your target audience</li>
                  <li>• Include desired call-to-action</li>
                  <li>• Mention key points to cover</li>
                  <li>• Specify tone and style preferences</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-dark-text">Generated Content</h2>
              {generatedContent && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={copyContent}
                    className="p-2 text-dark-textSecondary hover:text-dark-text transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>

            {generatedContent ? (
              <div className="space-y-4">
                <div className="p-4 bg-dark-bg rounded-lg border border-dark-border">
                  <div className="whitespace-pre-wrap text-dark-text text-sm leading-relaxed">
                    {generatedContent}
                  </div>
                </div>

                {/* Character Count */}
                <div className="flex items-center justify-between text-xs text-dark-textSecondary">
                  <span>Character count: {generatedContent.length}</span>
                  <span>
                    Platform limit: {platforms.find(p => p.id === selectedPlatform)?.limit}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button
                    onClick={saveAsDraft}
                    className="flex-1 btn-secondary"
                  >
                    Save as Draft
                  </button>
                  <button
                    onClick={() => {/* Navigate to scheduler */}}
                    className="flex-1 btn-primary"
                  >
                    Schedule Post
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Sparkles className="w-12 h-12 text-dark-textSecondary mb-4" />
                <p className="text-dark-textSecondary mb-2">No content generated yet</p>
                <p className="text-sm text-dark-textSecondary">
                  Enter a prompt and click generate to create AI-powered content
                </p>
              </div>
            )}
          </div>

          {/* Brand Guidelines Preview */}
          {selectedBrand && (
            <div className="card">
              <h3 className="font-medium text-dark-text mb-3">Brand Guidelines</h3>
              {(() => {
                const brand = state.brands.find(b => b.id === selectedBrand)
                return (
                  <div className="space-y-3">
                    <div>
                      <span className="text-xs text-dark-textSecondary">Colors:</span>
                      <div className="flex space-x-2 mt-1">
                        {brand?.colors.map((color, index) => (
                          <div
                            key={index}
                            className="w-6 h-6 rounded border border-dark-border"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-dark-textSecondary">Tone:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {brand?.toneKeywords.map((keyword, index) => (
                          <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
import React, { useState } from 'react'
import { Sparkles, Send, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import OpenAI from 'openai'

export default function AIContentGenerator({ platform, onContentGenerated }) {
  const { activeBrandData, aiCredits, dispatch } = useApp()
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [suggestions] = useState([
    'Write about productivity tips',
    'Share an inspiring quote',
    'Discuss industry trends',
    'Create an engaging question',
    'Share a personal story'
  ])

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'sk-demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generateContent = async (userPrompt) => {
    if (!userPrompt.trim() || aiCredits <= 0) return

    setIsGenerating(true)
    dispatch({ type: 'USE_AI_CREDIT' })

    try {
      const brandTone = activeBrandData?.toneKeywords?.join(', ') || 'professional, friendly'
      const platformGuidelines = {
        twitter: 'Keep it under 280 characters, use emojis, include hashtags',
        instagram: 'Engaging caption with emojis, ask questions, use relevant hashtags',
        linkedin: 'Professional tone, longer format acceptable, industry-focused',
        facebook: 'Conversational, engaging, moderate length'
      }

      const systemPrompt = `You are a social media content expert. Create ${platform} content that is ${brandTone} in tone. 
      Platform guidelines: ${platformGuidelines[platform]}
      Brand context: ${activeBrandData?.name || 'Personal Brand'}
      
      Generate content that is engaging, on-brand, and optimized for ${platform}.
      Also suggest 2-3 visual concepts that would complement this post.
      
      Respond with JSON in this format:
      {
        "content": "the post content",
        "visualSuggestions": ["visual concept 1", "visual concept 2", "visual concept 3"]
      }`

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: 500
      })

      const response = completion.choices[0]?.message?.content
      if (response) {
        try {
          const parsed = JSON.parse(response)
          onContentGenerated(parsed.content, parsed.visualSuggestions)
        } catch {
          // Fallback if JSON parsing fails
          onContentGenerated(response, [])
        }
      }
    } catch (error) {
      console.error('Error generating content:', error)
      // Demo fallback content
      const demoContent = generateDemoContent(userPrompt, platform)
      onContentGenerated(demoContent.content, demoContent.visualSuggestions)
    } finally {
      setIsGenerating(false)
      setPrompt('')
    }
  }

  const generateDemoContent = (userPrompt, platform) => {
    const contents = {
      twitter: `🚀 Just discovered an amazing ${userPrompt.toLowerCase()} that's a total game-changer! Who else is excited about this? #Innovation #Growth`,
      instagram: `✨ Today I'm sharing something incredible about ${userPrompt.toLowerCase()}! 
      
What's your experience with this? Drop a comment below and let's discuss! 💬

#inspiration #growth #community`,
      linkedin: `I've been reflecting on ${userPrompt.toLowerCase()} and wanted to share some insights with my network.

This topic is particularly relevant in today's landscape, and I believe we can all benefit from discussing it further.

What are your thoughts? I'd love to hear different perspectives in the comments.`,
      facebook: `Hey everyone! 👋 

I've been thinking about ${userPrompt.toLowerCase()} lately and wanted to get your thoughts. It's fascinating how this impacts our daily lives.

What's your experience? Share your stories below! 💭`
    }

    const visualSuggestions = [
      `Clean, minimalist graphic with key words about ${userPrompt}`,
      `Behind-the-scenes photo or video related to ${userPrompt}`,
      `Colorful quote card with inspiring message about ${userPrompt}`
    ]

    return {
      content: contents[platform] || contents.twitter,
      visualSuggestions
    }
  }

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-semibold text-textPrimary">AI Content Generator</h2>
      </div>

      {/* Quick Suggestions */}
      <div className="mb-4">
        <p className="text-sm text-textSecondary mb-3">Quick suggestions:</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setPrompt(suggestion)}
              className="px-3 py-1 text-xs bg-gray-100 text-textSecondary rounded-full hover:bg-gray-200 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-textPrimary mb-2">
            What would you like to create content about?
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Write about productivity tips for remote workers"
            className="input-field h-24 resize-none"
            disabled={isGenerating}
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-textSecondary">
            AI Credits: {aiCredits}
          </span>
          <button
            onClick={() => generateContent(prompt)}
            disabled={!prompt.trim() || isGenerating || aiCredits <= 0}
            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Generate Content
              </>
            )}
          </button>
        </div>
      </div>

      {/* Brand Context */}
      {activeBrandData && (
        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <h4 className="text-sm font-medium text-textPrimary mb-2">Brand Context:</h4>
          <div className="space-y-1 text-sm text-textSecondary">
            <p><span className="font-medium">Brand:</span> {activeBrandData.name}</p>
            <p><span className="font-medium">Tone:</span> {activeBrandData.toneKeywords?.join(', ')}</p>
          </div>
        </div>
      )}
    </div>
  )
}
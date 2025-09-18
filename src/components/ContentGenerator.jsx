import React, { useState } from 'react'
import { useContent } from '../context/ContentContext'
import { Sparkles, Wand2, Copy, RefreshCw, Send } from 'lucide-react'
import OpenAI from 'openai'

const ContentGenerator = () => {
  const { addPost, getActiveBrand } = useContent()
  const [prompt, setPrompt] = useState('')
  const [platform, setPlatform] = useState('twitter')
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [visualSuggestions, setVisualSuggestions] = useState([])

  const activeBrand = getActiveBrand()

  const platforms = [
    { id: 'twitter', name: 'Twitter', maxChars: 280 },
    { id: 'instagram', name: 'Instagram', maxChars: 2200 },
    { id: 'linkedin', name: 'LinkedIn', maxChars: 3000 },
    { id: 'facebook', name: 'Facebook', maxChars: 2000 }
  ]

  const generateContent = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    
    try {
      // Initialize OpenAI with your API key
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      })

      const brandContext = activeBrand ? 
        `Brand tone: ${activeBrand.toneKeywords.join(', ')}. ` : ''
      
      const platformContext = platform === 'twitter' ? 
        'Keep it concise and engaging for Twitter (under 280 characters). ' :
        platform === 'instagram' ? 
        'Make it visual and engaging for Instagram with relevant hashtags. ' :
        platform === 'linkedin' ? 
        'Professional tone suitable for LinkedIn networking. ' :
        'Engaging and friendly for Facebook. '

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `You are a social media content creator. ${brandContext}${platformContext}Create engaging, on-brand content.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      const content = completion.choices[0]?.message?.content || "Generated content would appear here"
      setGeneratedContent(content)

      // Generate visual suggestions
      const visualPrompt = `Based on this social media post: "${content}", suggest 3 visual concepts or image ideas that would complement this content.`
      
      const visualCompletion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a visual content strategist. Provide brief, creative visual suggestions for social media posts."
          },
          {
            role: "user",
            content: visualPrompt
          }
        ],
        max_tokens: 300,
        temperature: 0.8,
      })

      const suggestions = visualCompletion.choices[0]?.message?.content?.split('\n').filter(s => s.trim()) || [
        "Professional headshot with branded background",
        "Minimalist graphic with key message",
        "Behind-the-scenes photo with natural lighting"
      ]
      
      setVisualSuggestions(suggestions.slice(0, 3))

    } catch (error) {
      console.error('Error generating content:', error)
      // Demo content for when API is not available
      setGeneratedContent(`🚀 ${prompt} - This is demo content! In production, this would be AI-generated content tailored to your brand and platform. #ContentCreation #AI`)
      setVisualSuggestions([
        "Professional headshot with branded background",
        "Minimalist graphic with key message", 
        "Behind-the-scenes photo with natural lighting"
      ])
    }
    
    setIsGenerating(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
  }

  const schedulePost = () => {
    if (!generatedContent) return

    const newPost = {
      brandId: activeBrand?.id,
      content: generatedContent,
      platform,
      scheduledTime: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
      status: 'draft',
      aiGenerated: true
    }

    addPost(newPost)
    setGeneratedContent('')
    setPrompt('')
    alert('Post saved as draft!')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-primary bg-opacity-20 rounded-md">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-dark-text">AI Content Generator</h1>
            <p className="text-dark-textSecondary">Create engaging social media content with AI assistance</p>
          </div>
        </div>

        {/* Brand Selection */}
        {activeBrand && (
          <div className="mb-6 p-4 bg-dark-bg rounded-md border border-dark-border">
            <h3 className="text-sm font-medium text-dark-text mb-2">Active Brand</h3>
            <div className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: activeBrand.colors[0] }}
              />
              <span className="text-dark-text font-medium">{activeBrand.name}</span>
              <span className="text-dark-textSecondary text-sm">
                Tone: {activeBrand.toneKeywords.join(', ')}
              </span>
            </div>
          </div>
        )}

        {/* Platform Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-dark-text mb-3">
            Select Platform
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {platforms.map((p) => (
              <button
                key={p.id}
                onClick={() => setPlatform(p.id)}
                className={`p-3 rounded-md border text-center transition-colors duration-200 ${
                  platform === p.id
                    ? 'bg-primary text-white border-primary'
                    : 'bg-dark-bg text-dark-text border-dark-border hover:border-primary'
                }`}
              >
                <div className="font-medium">{p.name}</div>
                <div className="text-xs opacity-75">{p.maxChars} chars</div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Prompt */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-dark-text mb-3">
            Describe your content idea
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Create a motivational post about productivity tips for remote workers'"
            className="w-full h-24 px-4 py-3 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={generateContent}
          disabled={!prompt.trim() || isGenerating}
          className="btn-primary w-full md:w-auto flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>Generate Content</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Content */}
      {generatedContent && (
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-text">Generated Content</h2>
            <div className="flex space-x-2">
              <button
                onClick={copyToClipboard}
                className="p-2 hover:bg-dark-border rounded-md transition-colors duration-200"
                title="Copy to clipboard"
              >
                <Copy className="w-4 h-4 text-dark-textSecondary" />
              </button>
              <button
                onClick={generateContent}
                className="p-2 hover:bg-dark-border rounded-md transition-colors duration-200"
                title="Regenerate"
              >
                <RefreshCw className="w-4 h-4 text-dark-textSecondary" />
              </button>
            </div>
          </div>

          <div className="bg-dark-bg rounded-md p-4 border border-dark-border mb-4">
            <p className="text-dark-text whitespace-pre-wrap">{generatedContent}</p>
            <div className="mt-3 text-sm text-dark-textSecondary">
              {generatedContent.length} / {platforms.find(p => p.id === platform)?.maxChars} characters
            </div>
          </div>

          <button
            onClick={schedulePost}
            className="btn-primary flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Save as Draft</span>
          </button>
        </div>
      )}

      {/* Visual Suggestions */}
      {visualSuggestions.length > 0 && (
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h2 className="text-lg font-semibold text-dark-text mb-4">Visual Suggestions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visualSuggestions.map((suggestion, index) => (
              <div key={index} className="bg-dark-bg rounded-md p-4 border border-dark-border">
                <div className="w-full h-32 bg-gradient-to-br from-primary to-accent rounded-md mb-3 flex items-center justify-center">
                  <span className="text-white font-medium">Visual {index + 1}</span>
                </div>
                <p className="text-dark-text text-sm">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentGenerator
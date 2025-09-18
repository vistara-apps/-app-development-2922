import React, { useState } from 'react'
import { Bot, Send, Lightbulb, TrendingUp, Users, MessageSquare } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function AIAssistant() {
  const { activeBrandData, aiCredits } = useApp()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: `Hello! I'm your AI assistant for ${activeBrandData?.name || 'your brand'}. I can help you with content ideas, strategy advice, trend analysis, and more. What would you like to explore today?`
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const suggestions = [
    {
      icon: Lightbulb,
      title: 'Content Ideas',
      description: 'Get fresh post ideas for your niche',
      prompt: 'Give me 5 content ideas for my social media this week'
    },
    {
      icon: TrendingUp,
      title: 'Trend Analysis',
      description: 'Analyze current trends in your industry',
      prompt: 'What are the current trending topics in my industry?'
    },
    {
      icon: Users,
      title: 'Audience Insights',
      description: 'Learn more about your target audience',
      prompt: 'Help me understand my target audience better'
    },
    {
      icon: MessageSquare,
      title: 'Engagement Strategy',
      description: 'Improve your social media engagement',
      prompt: 'How can I improve engagement on my social media posts?'
    }
  ]

  const handleSendMessage = async (message = inputMessage) => {
    if (!message.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: generateAIResponse(message)
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (userMessage) => {
    const responses = {
      'content ideas': `Here are 5 content ideas for ${activeBrandData?.name || 'your brand'}:

1. **Behind-the-scenes**: Share your creative process or daily workflow
2. **Tips & Tricks**: Share valuable insights from your expertise
3. **User-generated content**: Showcase customer stories or testimonials
4. **Industry insights**: Comment on recent trends or news in your field
5. **Personal story**: Share a challenge you overcame and lessons learned

Each of these aligns with your brand tone: ${activeBrandData?.toneKeywords?.join(', ') || 'professional, friendly'}`,

      'trending topics': `Based on current social media trends, here are topics relevant to your industry:

• **AI and automation** - How technology is changing work
• **Sustainability practices** - Eco-friendly business approaches  
• **Remote work culture** - Tips for productivity and wellness
• **Personal branding** - Building authentic online presence
• **Community building** - Creating engaged audiences

Consider creating content that combines these trends with your unique perspective and brand voice.`,

      'target audience': `To better understand your target audience, consider these insights:

**Demographics to research:**
• Age range and life stage
• Professional background and interests
• Social media platform preferences
• Content consumption habits

**Engagement patterns:**
• When they're most active online
• What type of content they share
• Which formats they prefer (video, images, text)

**Pain points to address:**
• Common challenges in their industry
• Goals they're trying to achieve
• Questions they frequently ask

Would you like me to help you create audience personas or research specific segments?`,

      'engagement strategy': `Here's a comprehensive engagement strategy for your social media:

**Content Optimization:**
• Post when your audience is most active
• Use trending hashtags relevant to your niche
• Include clear calls-to-action in every post

**Community Building:**
• Respond to comments within 2-4 hours
• Ask questions to encourage discussion
• Share and comment on others' content in your industry

**Content Mix (80/20 rule):**
• 80% valuable, educational, or entertaining content
• 20% promotional content about your brand

**Consistency:**
• Maintain your brand voice: ${activeBrandData?.toneKeywords?.join(', ') || 'professional, friendly'}
• Post regularly but prioritize quality over quantity
• Use consistent visual branding elements`
    }

    // Find the most relevant response
    const messageKey = Object.keys(responses).find(key => 
      userMessage.toLowerCase().includes(key)
    )

    return messageKey ? responses[messageKey] : 
      `Great question! Based on your brand guidelines for ${activeBrandData?.name || 'your brand'}, I'd recommend focusing on content that reflects your ${activeBrandData?.toneKeywords?.join(', ') || 'professional'} tone. 

Would you like me to help you with:
• Specific content ideas for your industry
• Platform-specific strategies
• Brand consistency tips
• Audience engagement tactics

Just let me know what you'd like to explore further!`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">AI Assistant</h1>
          <p className="text-textSecondary">Get personalized advice and insights for your brand</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2 space-y-4">
          {/* Messages */}
          <div className="card h-96 flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg whitespace-pre-wrap ${
                      message.type === 'user'
                        ? 'bg-primary text-white ml-4'
                        : 'bg-gray-100 text-textPrimary mr-4'
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-textPrimary p-3 rounded-lg mr-4">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything about your content strategy..."
                className="input-field flex-1"
                disabled={isTyping}
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isTyping}
                className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Suggestions Sidebar */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Suggestions</h3>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(suggestion.prompt)}
                  className="w-full text-left p-3 border border-gray-200 rounded-md hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <suggestion.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-textPrimary">{suggestion.title}</h4>
                      <p className="text-xs text-textSecondary mt-1">{suggestion.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Brand Context */}
          <div className="card">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Current Brand Context</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-textSecondary">Active Brand:</span>
                <p className="font-medium text-textPrimary">{activeBrandData?.name || 'No brand selected'}</p>
              </div>
              
              {activeBrandData?.toneKeywords && (
                <div>
                  <span className="text-textSecondary">Brand Tone:</span>
                  <p className="font-medium text-textPrimary">{activeBrandData.toneKeywords.join(', ')}</p>
                </div>
              )}
              
              <div>
                <span className="text-textSecondary">AI Credits:</span>
                <p className="font-medium text-primary">{aiCredits} remaining</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
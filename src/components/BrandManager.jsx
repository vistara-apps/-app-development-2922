import React, { useState } from 'react'
import { useContent } from '../context/ContentContext'
import { Palette, Plus, Edit3, Trash2, Check } from 'lucide-react'

const BrandManager = () => {
  const { brands, addBrand, updateBrand, deleteBrand } = useContent()
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    colors: ['#3B82F6', '#EF4444'],
    fonts: ['Inter'],
    toneKeywords: []
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingId) {
      updateBrand(editingId, formData)
      setEditingId(null)
    } else {
      addBrand(formData)
      setIsCreating(false)
    }
    
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      colors: ['#3B82F6', '#EF4444'],
      fonts: ['Inter'],
      toneKeywords: []
    })
  }

  const startEdit = (brand) => {
    setFormData({
      name: brand.name,
      colors: brand.colors,
      fonts: brand.fonts,
      toneKeywords: brand.toneKeywords
    })
    setEditingId(brand.id)
    setIsCreating(true)
  }

  const cancelEdit = () => {
    setIsCreating(false)
    setEditingId(null)
    resetForm()
  }

  const addToneKeyword = (keyword) => {
    if (keyword && !formData.toneKeywords.includes(keyword)) {
      setFormData({
        ...formData,
        toneKeywords: [...formData.toneKeywords, keyword]
      })
    }
  }

  const removeToneKeyword = (keyword) => {
    setFormData({
      ...formData,
      toneKeywords: formData.toneKeywords.filter(k => k !== keyword)
    })
  }

  const suggestedTones = [
    'professional', 'friendly', 'casual', 'witty', 'inspiring',
    'educational', 'playful', 'serious', 'energetic', 'calm'
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary bg-opacity-20 rounded-md">
            <Palette className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-dark-text">Brand Manager</h1>
            <p className="text-dark-textSecondary">Manage your brand identities and guidelines</p>
          </div>
        </div>
        
        {!isCreating && (
          <button
            onClick={() => setIsCreating(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Brand</span>
          </button>
        )}
      </div>

      {/* Create/Edit Form */}
      {isCreating && (
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h2 className="text-lg font-semibold text-dark-text mb-4">
            {editingId ? 'Edit Brand' : 'Create New Brand'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Brand Name */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Brand Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="e.g., My Personal Brand"
                required
              />
            </div>

            {/* Colors */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Brand Colors
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-dark-textSecondary mb-1">Primary Color</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={formData.colors[0]}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: [e.target.value, formData.colors[1]]
                      })}
                      className="w-12 h-12 rounded-md border border-dark-border"
                    />
                    <input
                      type="text"
                      value={formData.colors[0]}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: [e.target.value, formData.colors[1]]
                      })}
                      className="flex-1 px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-dark-textSecondary mb-1">Secondary Color</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={formData.colors[1]}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: [formData.colors[0], e.target.value]
                      })}
                      className="w-12 h-12 rounded-md border border-dark-border"
                    />
                    <input
                      type="text"
                      value={formData.colors[1]}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: [formData.colors[0], e.target.value]
                      })}
                      className="flex-1 px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tone Keywords */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Brand Tone & Voice
              </label>
              
              {/* Selected Keywords */}
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.toneKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary text-white"
                  >
                    {keyword}
                    <button
                      type="button"
                      onClick={() => removeToneKeyword(keyword)}
                      className="ml-2 hover:text-gray-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              {/* Suggested Keywords */}
              <div className="space-y-2">
                <p className="text-xs text-dark-textSecondary">Suggested tones:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedTones
                    .filter(tone => !formData.toneKeywords.includes(tone))
                    .map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => addToneKeyword(tone)}
                      className="px-3 py-1 text-sm border border-dark-border rounded-full text-dark-textSecondary hover:border-primary hover:text-primary transition-colors duration-200"
                    >
                      + {tone}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex space-x-3">
              <button
                type="submit"
                className="btn-primary flex items-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>{editingId ? 'Update Brand' : 'Create Brand'}</span>
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Brands List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="bg-dark-surface rounded-lg p-6 border border-dark-border"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  {brand.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-full border border-dark-border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-text">{brand.name}</h3>
                  {brand.isDefault && (
                    <span className="text-xs text-primary font-medium">Default Brand</span>
                  )}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => startEdit(brand)}
                  className="p-2 hover:bg-dark-border rounded-md transition-colors duration-200"
                >
                  <Edit3 className="w-4 h-4 text-dark-textSecondary" />
                </button>
                {!brand.isDefault && (
                  <button
                    onClick={() => deleteBrand(brand.id)}
                    className="p-2 hover:bg-dark-border rounded-md transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-dark-textSecondary mb-1">TONE & VOICE</p>
                <div className="flex flex-wrap gap-1">
                  {brand.toneKeywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="px-2 py-1 text-xs bg-dark-bg text-dark-text rounded-md"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-dark-textSecondary mb-1">FONTS</p>
                <div className="flex flex-wrap gap-1">
                  {brand.fonts.map((font) => (
                    <span
                      key={font}
                      className="px-2 py-1 text-xs bg-dark-bg text-dark-text rounded-md"
                      style={{ fontFamily: font }}
                    >
                      {font}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {brands.length === 0 && !isCreating && (
        <div className="text-center py-12">
          <Palette className="w-16 h-16 text-dark-textSecondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-text mb-2">No brands yet</h3>
          <p className="text-dark-textSecondary mb-4">
            Create your first brand to start generating consistent content
          </p>
          <button
            onClick={() => setIsCreating(true)}
            className="btn-primary"
          >
            Create Your First Brand
          </button>
        </div>
      )}
    </div>
  )
}

export default BrandManager
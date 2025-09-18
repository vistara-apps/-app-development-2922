import React, { useState } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
import { HexColorPicker } from 'react-colorful'
import { useApp } from '../context/AppContext'

export default function BrandConfigurator({ brand, onClose }) {
  const { dispatch } = useApp()
  const [formData, setFormData] = useState({
    name: brand?.name || '',
    colors: brand?.colors || ['#3B82F6', '#F59E0B'],
    fonts: brand?.fonts || ['Inter'],
    toneKeywords: brand?.toneKeywords || ['professional']
  })
  const [showColorPicker, setShowColorPicker] = useState(null)
  const [newKeyword, setNewKeyword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (brand) {
      // Update existing brand
      dispatch({
        type: 'UPDATE_BRAND',
        payload: { ...brand, ...formData }
      })
    } else {
      // Create new brand
      const newBrand = {
        brandId: `brand-${Date.now()}`,
        userId: 'user-1',
        ...formData
      }
      dispatch({ type: 'ADD_BRAND', payload: newBrand })
    }
    
    onClose()
  }

  const updateColor = (index, color) => {
    const newColors = [...formData.colors]
    newColors[index] = color
    setFormData({ ...formData, colors: newColors })
  }

  const addColor = () => {
    if (formData.colors.length < 5) {
      setFormData({
        ...formData,
        colors: [...formData.colors, '#000000']
      })
    }
  }

  const removeColor = (index) => {
    if (formData.colors.length > 1) {
      const newColors = formData.colors.filter((_, i) => i !== index)
      setFormData({ ...formData, colors: newColors })
    }
  }

  const addKeyword = () => {
    if (newKeyword.trim() && !formData.toneKeywords.includes(newKeyword.trim())) {
      setFormData({
        ...formData,
        toneKeywords: [...formData.toneKeywords, newKeyword.trim()]
      })
      setNewKeyword('')
    }
  }

  const removeKeyword = (keyword) => {
    setFormData({
      ...formData,
      toneKeywords: formData.toneKeywords.filter(k => k !== keyword)
    })
  }

  const tonePresets = [
    'professional', 'friendly', 'casual', 'formal', 'witty', 'inspiring',
    'authoritative', 'conversational', 'energetic', 'calm', 'playful', 'serious'
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-surface rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-gray-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-textPrimary">
              {brand ? 'Edit Brand' : 'Create New Brand'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <X className="w-5 h-5 text-textSecondary" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Brand Name */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Brand Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="Enter brand name"
              required
            />
          </div>

          {/* Brand Colors */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Brand Colors
            </label>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-3">
                {formData.colors.map((color, index) => (
                  <div key={index} className="relative">
                    <button
                      type="button"
                      onClick={() => setShowColorPicker(showColorPicker === index ? null : index)}
                      className="w-12 h-12 rounded-md border-2 border-gray-200 cursor-pointer hover:border-primary transition-colors"
                      style={{ backgroundColor: color }}
                    />
                    {formData.colors.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeColor(index)}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                    
                    {showColorPicker === index && (
                      <div className="absolute top-14 left-0 z-10 bg-white p-3 rounded-lg shadow-lg border">
                        <HexColorPicker
                          color={color}
                          onChange={(newColor) => updateColor(index, newColor)}
                        />
                        <input
                          type="text"
                          value={color}
                          onChange={(e) => updateColor(index, e.target.value)}
                          className="w-full mt-3 px-2 py-1 text-sm border border-gray-200 rounded"
                        />
                      </div>
                    )}
                  </div>
                ))}
                
                {formData.colors.length < 5 && (
                  <button
                    type="button"
                    onClick={addColor}
                    className="w-12 h-12 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tone Keywords */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Brand Tone & Voice
            </label>
            
            {/* Current Keywords */}
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.toneKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  {keyword}
                  <button
                    type="button"
                    onClick={() => removeKeyword(keyword)}
                    className="w-4 h-4 flex items-center justify-center hover:bg-primary/20 rounded-full"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Add New Keyword */}
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                className="input-field flex-1"
                placeholder="Add tone keyword"
              />
              <button
                type="button"
                onClick={addKeyword}
                className="btn-secondary"
              >
                Add
              </button>
            </div>

            {/* Preset Keywords */}
            <div>
              <p className="text-xs text-textSecondary mb-2">Quick add:</p>
              <div className="flex flex-wrap gap-1">
                {tonePresets.filter(preset => !formData.toneKeywords.includes(preset)).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setFormData({
                      ...formData,
                      toneKeywords: [...formData.toneKeywords, preset]
                    })}
                    className="text-xs px-2 py-1 bg-gray-100 text-textSecondary rounded-full hover:bg-gray-200 transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              {brand ? 'Update Brand' : 'Create Brand'}
            </button>
          </div>
        </form>
      </div>

      {/* Close color picker when clicking outside */}
      {showColorPicker !== null && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowColorPicker(null)}
        />
      )}
    </div>
  )
}
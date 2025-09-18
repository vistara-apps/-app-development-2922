import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Palette, 
  Type, 
  MessageSquare,
  Save,
  X
} from 'lucide-react'
import { clsx } from 'clsx'

export default function BrandManager() {
  const { state, dispatch } = useApp()
  const [isCreating, setIsCreating] = useState(false)
  const [editingBrand, setEditingBrand] = useState(null)
  const [brandForm, setBrandForm] = useState({
    name: '',
    colors: ['#3B82F6', '#F59E0B'],
    fonts: ['Inter'],
    toneKeywords: ['professional']
  })

  const predefinedColors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#EC4899', '#14B8A6', '#F97316', '#6366F1', '#84CC16'
  ]

  const predefinedFonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat',
    'Poppins', 'Source Sans Pro', 'Raleway', 'Work Sans', 'Nunito'
  ]

  const toneOptions = [
    'professional', 'friendly', 'casual', 'authoritative', 'playful',
    'inspiring', 'witty', 'caring', 'bold', 'sophisticated'
  ]

  const startCreating = () => {
    setIsCreating(true)
    setBrandForm({
      name: '',
      colors: ['#3B82F6', '#F59E0B'],
      fonts: ['Inter'],
      toneKeywords: ['professional']
    })
  }

  const startEditing = (brand) => {
    setEditingBrand(brand.id)
    setBrandForm({
      name: brand.name,
      colors: [...brand.colors],
      fonts: [...brand.fonts],
      toneKeywords: [...brand.toneKeywords]
    })
  }

  const cancelEditing = () => {
    setIsCreating(false)
    setEditingBrand(null)
    setBrandForm({
      name: '',
      colors: ['#3B82F6', '#F59E0B'],
      fonts: ['Inter'],
      toneKeywords: ['professional']
    })
  }

  const saveBrand = () => {
    if (!brandForm.name.trim()) return

    if (isCreating) {
      const newBrand = {
        id: Date.now().toString(),
        ...brandForm,
        isDefault: state.brands.length === 0
      }
      dispatch({ type: 'ADD_BRAND', payload: newBrand })
    } else if (editingBrand) {
      const existingBrand = state.brands.find(b => b.id === editingBrand)
      const updatedBrand = {
        ...existingBrand,
        ...brandForm
      }
      dispatch({ type: 'UPDATE_BRAND', payload: updatedBrand })
    }

    cancelEditing()
  }

  const updateColor = (index, color) => {
    const newColors = [...brandForm.colors]
    newColors[index] = color
    setBrandForm({ ...brandForm, colors: newColors })
  }

  const addColor = () => {
    if (brandForm.colors.length < 5) {
      setBrandForm({ 
        ...brandForm, 
        colors: [...brandForm.colors, '#3B82F6'] 
      })
    }
  }

  const removeColor = (index) => {
    if (brandForm.colors.length > 1) {
      const newColors = brandForm.colors.filter((_, i) => i !== index)
      setBrandForm({ ...brandForm, colors: newColors })
    }
  }

  const toggleFont = (font) => {
    const isSelected = brandForm.fonts.includes(font)
    if (isSelected) {
      setBrandForm({
        ...brandForm,
        fonts: brandForm.fonts.filter(f => f !== font)
      })
    } else {
      setBrandForm({
        ...brandForm,
        fonts: [...brandForm.fonts, font]
      })
    }
  }

  const toggleTone = (tone) => {
    const isSelected = brandForm.toneKeywords.includes(tone)
    if (isSelected) {
      setBrandForm({
        ...brandForm,
        toneKeywords: brandForm.toneKeywords.filter(t => t !== tone)
      })
    } else {
      setBrandForm({
        ...brandForm,
        toneKeywords: [...brandForm.toneKeywords, tone]
      })
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text mb-2">Brand Manager</h1>
          <p className="text-dark-textSecondary">Create and manage your brand guidelines for consistent content.</p>
        </div>
        {!isCreating && !editingBrand && (
          <button
            onClick={startCreating}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Brand</span>
          </button>
        )}
      </div>

      {/* Brand Form */}
      {(isCreating || editingBrand) && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-text">
              {isCreating ? 'Create New Brand' : 'Edit Brand'}
            </h2>
            <button
              onClick={cancelEditing}
              className="p-2 text-dark-textSecondary hover:text-dark-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Brand Name */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Brand Name</label>
              <input
                type="text"
                value={brandForm.name}
                onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })}
                placeholder="Enter brand name..."
                className="input-field"
              />
            </div>

            {/* Colors */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-3">Brand Colors</label>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  {brandForm.colors.map((color, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="relative">
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => updateColor(index, e.target.value)}
                          className="w-12 h-12 rounded border border-dark-border cursor-pointer"
                        />
                        <div
                          className="absolute inset-0 rounded border-2 border-dark-border pointer-events-none"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                      {brandForm.colors.length > 1 && (
                        <button
                          onClick={() => removeColor(index)}
                          className="p-1 text-red-400 hover:text-red-300 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  {brandForm.colors.length < 5 && (
                    <button
                      onClick={addColor}
                      className="w-12 h-12 border-2 border-dashed border-dark-border rounded flex items-center justify-center text-dark-textSecondary hover:text-dark-text hover:border-primary transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  )}
                </div>
                
                <div>
                  <p className="text-xs text-dark-textSecondary mb-2">Quick colors:</p>
                  <div className="flex flex-wrap gap-2">
                    {predefinedColors.map(color => (
                      <button
                        key={color}
                        onClick={() => {
                          if (brandForm.colors.length < 5 && !brandForm.colors.includes(color)) {
                            setBrandForm({ ...brandForm, colors: [...brandForm.colors, color] })
                          }
                        }}
                        className="w-8 h-8 rounded border border-dark-border hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Fonts */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-3">Typography</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                {predefinedFonts.map(font => (
                  <button
                    key={font}
                    onClick={() => toggleFont(font)}
                    className={clsx(
                      'p-3 text-left border rounded-lg transition-colors',
                      brandForm.fonts.includes(font)
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-dark-border bg-dark-card text-dark-text hover:border-primary/50'
                    )}
                    style={{ fontFamily: font }}
                  >
                    <span className="text-sm font-medium">{font}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Keywords */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-3">Brand Tone</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                {toneOptions.map(tone => (
                  <button
                    key={tone}
                    onClick={() => toggleTone(tone)}
                    className={clsx(
                      'p-3 text-center border rounded-lg transition-colors text-sm font-medium',
                      brandForm.toneKeywords.includes(tone)
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-dark-border bg-dark-card text-dark-text hover:border-primary/50'
                    )}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                onClick={saveBrand}
                disabled={!brandForm.name.trim()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{isCreating ? 'Create Brand' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Brands Grid */}
      {!isCreating && !editingBrand && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.brands.map(brand => (
            <div key={brand.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-dark-text">{brand.name}</h3>
                  {brand.isDefault && (
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded mt-1">
                      Default
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => startEditing(brand)}
                    className="p-2 text-dark-textSecondary hover:text-dark-text transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {!brand.isDefault && (
                    <button className="p-2 text-red-400 hover:text-red-300 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {/* Colors */}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Palette className="w-4 h-4 text-dark-textSecondary" />
                    <span className="text-sm font-medium text-dark-text">Colors</span>
                  </div>
                  <div className="flex space-x-2">
                    {brand.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded border border-dark-border"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Fonts */}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Type className="w-4 h-4 text-dark-textSecondary" />
                    <span className="text-sm font-medium text-dark-text">Typography</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {brand.fonts.map(font => (
                      <span key={font} className="px-2 py-1 bg-dark-bg text-dark-textSecondary text-xs rounded">
                        {font}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tone */}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-dark-textSecondary" />
                    <span className="text-sm font-medium text-dark-text">Tone</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {brand.toneKeywords.map(keyword => (
                      <span key={keyword} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {state.brands.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
              <Palette className="w-12 h-12 text-dark-textSecondary mb-4" />
              <h3 className="text-lg font-medium text-dark-text mb-2">No brands yet</h3>
              <p className="text-dark-textSecondary mb-4">Create your first brand to start generating consistent content.</p>
              <button
                onClick={startCreating}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Create Brand</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
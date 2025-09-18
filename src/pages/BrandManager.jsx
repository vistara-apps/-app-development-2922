import React, { useState } from 'react'
import { Plus, Edit3, Trash2, Palette } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BrandConfigurator from '../components/BrandConfigurator'

export default function BrandManager() {
  const { brands, activeBrand, dispatch } = useApp()
  const [showBrandForm, setShowBrandForm] = useState(false)
  const [editingBrand, setEditingBrand] = useState(null)

  const handleCreateBrand = () => {
    setEditingBrand(null)
    setShowBrandForm(true)
  }

  const handleEditBrand = (brand) => {
    setEditingBrand(brand)
    setShowBrandForm(true)
  }

  const handleDeleteBrand = (brandId) => {
    if (brands.length === 1) {
      alert('You must have at least one brand')
      return
    }
    
    // Add delete logic here
    console.log('Delete brand:', brandId)
  }

  const handleSetActive = (brandId) => {
    dispatch({ type: 'SET_ACTIVE_BRAND', payload: brandId })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">Brand Manager</h1>
          <p className="text-textSecondary mt-1">
            Manage your brand guidelines and ensure consistent messaging
          </p>
        </div>
        <button
          onClick={handleCreateBrand}
          className="btn-primary flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          Add Brand
        </button>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brands.map((brand) => (
          <div key={brand.brandId} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: brand.colors[0] }}
                >
                  {brand.name[0]}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-textPrimary">{brand.name}</h3>
                  {brand.brandId === activeBrand && (
                    <span className="text-xs bg-primary text-white px-2 py-1 rounded-full">
                      Active
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEditBrand(brand)}
                  className="p-2 text-textSecondary hover:text-primary transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteBrand(brand.brandId)}
                  className="p-2 text-textSecondary hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Brand Colors */}
            <div className="mb-4">
              <p className="text-sm text-textSecondary mb-2">Brand Colors</p>
              <div className="flex gap-2">
                {brand.colors.map((color, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 rounded-md border border-gray-200"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Tone Keywords */}
            <div className="mb-4">
              <p className="text-sm text-textSecondary mb-2">Brand Tone</p>
              <div className="flex flex-wrap gap-1">
                {brand.toneKeywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-100 text-textSecondary px-2 py-1 rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {brand.brandId !== activeBrand && (
                <button
                  onClick={() => handleSetActive(brand.brandId)}
                  className="text-sm text-primary hover:text-primary/80 font-medium"
                >
                  Set as Active
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Brand Form Modal */}
      {showBrandForm && (
        <BrandConfigurator
          brand={editingBrand}
          onClose={() => setShowBrandForm(false)}
        />
      )}
    </div>
  )
}
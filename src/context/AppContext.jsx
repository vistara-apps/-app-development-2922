import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'demo@contentspark.ai',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString()
  },
  brands: [
    {
      brandId: 'brand-1',
      userId: 'user-1',
      name: 'Personal Brand',
      colors: ['#3B82F6', '#F59E0B'],
      fonts: ['Inter', 'Poppins'],
      toneKeywords: ['professional', 'friendly', 'insightful']
    }
  ],
  posts: [
    {
      postId: 'post-1',
      brandId: 'brand-1',
      userId: 'user-1',
      content: 'Just discovered an amazing productivity tip that changed my workflow! 🚀',
      platform: 'twitter',
      scheduledTime: new Date(Date.now() + 86400000).toISOString(),
      status: 'scheduled',
      aiGenerated: true
    }
  ],
  activeBrand: 'brand-1',
  aiCredits: 50
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_BRAND':
      return {
        ...state,
        brands: [...state.brands, action.payload]
      }
    case 'UPDATE_BRAND':
      return {
        ...state,
        brands: state.brands.map(brand =>
          brand.brandId === action.payload.brandId ? action.payload : brand
        )
      }
    case 'SET_ACTIVE_BRAND':
      return {
        ...state,
        activeBrand: action.payload
      }
    case 'ADD_POST':
      return {
        ...state,
        posts: [...state.posts, action.payload]
      }
    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload.postId ? action.payload : post
        )
      }
    case 'DELETE_POST':
      return {
        ...state,
        posts: state.posts.filter(post => post.postId !== action.payload)
      }
    case 'USE_AI_CREDIT':
      return {
        ...state,
        aiCredits: Math.max(0, state.aiCredits - 1)
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const value = {
    ...state,
    dispatch,
    activeBrandData: state.brands.find(brand => brand.brandId === state.activeBrand)
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: '1',
    email: 'user@contentspark.ai',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  },
  brands: [
    {
      id: '1',
      name: 'Personal Brand',
      colors: ['#3B82F6', '#F59E0B'],
      fonts: ['Inter', 'Roboto'],
      toneKeywords: ['professional', 'friendly', 'engaging'],
      isDefault: true
    }
  ],
  posts: [],
  aiCredits: 50,
  loading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'ADD_BRAND':
      return { ...state, brands: [...state.brands, action.payload] }
    case 'UPDATE_BRAND':
      return {
        ...state,
        brands: state.brands.map(brand =>
          brand.id === action.payload.id ? action.payload : brand
        )
      }
    case 'ADD_POST':
      return { ...state, posts: [...state.posts, action.payload] }
    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload.id ? action.payload : post
        )
      }
    case 'USE_AI_CREDITS':
      return { ...state, aiCredits: Math.max(0, state.aiCredits - action.payload) }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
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
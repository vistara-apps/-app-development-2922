import React, { createContext, useContext, useState } from 'react'

const ContentContext = createContext()

export const useContent = () => {
  const context = useContext(ContentContext)
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider')
  }
  return context
}

export const ContentProvider = ({ children }) => {
  const [brands, setBrands] = useState([
    {
      id: '1',
      name: 'Personal Brand',
      colors: ['#3B82F6', '#EF4444'],
      fonts: ['Inter', 'Arial'],
      toneKeywords: ['friendly', 'professional', 'engaging'],
      isDefault: true
    }
  ])

  const [posts, setPosts] = useState([
    {
      id: '1',
      brandId: '1',
      content: 'Just launched our new AI-powered content tool! 🚀 Game-changer for creators.',
      platform: 'twitter',
      scheduledTime: new Date(Date.now() + 86400000).toISOString(),
      status: 'scheduled',
      aiGenerated: true
    },
    {
      id: '2',
      brandId: '1',
      content: 'Tips for maintaining brand consistency across social platforms...',
      platform: 'linkedin',
      scheduledTime: new Date(Date.now() + 172800000).toISOString(),
      status: 'draft',
      aiGenerated: true
    }
  ])

  const [user] = useState({
    id: '1',
    email: 'user@example.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  })

  const addBrand = (brand) => {
    const newBrand = {
      ...brand,
      id: Date.now().toString(),
      isDefault: brands.length === 0
    }
    setBrands([...brands, newBrand])
  }

  const updateBrand = (id, updates) => {
    setBrands(brands.map(brand => 
      brand.id === id ? { ...brand, ...updates } : brand
    ))
  }

  const deleteBrand = (id) => {
    setBrands(brands.filter(brand => brand.id !== id))
  }

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now().toString(),
      userId: user.id
    }
    setPosts([...posts, newPost])
  }

  const updatePost = (id, updates) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, ...updates } : post
    ))
  }

  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id))
  }

  const getActiveBrand = () => {
    return brands.find(brand => brand.isDefault) || brands[0]
  }

  return (
    <ContentContext.Provider value={{
      brands,
      posts,
      user,
      addBrand,
      updateBrand,
      deleteBrand,
      addPost,
      updatePost,
      deletePost,
      getActiveBrand
    }}>
      {children}
    </ContentContext.Provider>
  )
}
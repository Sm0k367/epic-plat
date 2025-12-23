import React, { createContext, useContext, useState, useCallback } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import api from '../utils/api'

const UserContext = createContext()

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [preferences, setPreferences] = useState({})

  // Fetch user profile
  const { data: userData, isLoading: userLoading } = useQuery({
    queryKey: ['user', 'profile'],
    queryFn: async () => {
      try {
        const response = await api.get('/api/user/profile')
        setUser(response.data)
        setIsAuthenticated(true)
        return response.data
      } catch (error) {
        setIsAuthenticated(false)
        return null
      }
    },
    enabled: !!localStorage.getItem('token'),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })

  // Fetch user preferences
  const { data: preferencesData } = useQuery({
    queryKey: ['user', 'preferences'],
    queryFn: async () => {
      const response = await api.get('/api/user/preferences')
      setPreferences(response.data)
      return response.data
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  })

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      const response = await api.post('/api/auth/login', credentials)
      localStorage.setItem('token', response.data.token)
      setUser(response.data.user)
      setIsAuthenticated(true)
      return response.data
    },
  })

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      await api.post('/api/auth/logout')
      localStorage.removeItem('token')
      setUser(null)
      setIsAuthenticated(false)
    },
  })

  // Update preferences mutation
  const updatePreferencesMutation = useMutation({
    mutationFn: async (newPreferences) => {
      const response = await api.put('/api/user/preferences', newPreferences)
      setPreferences(response.data)
      return response.data
    },
  })

  // Update user profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (profileData) => {
      const response = await api.put('/api/user/profile', profileData)
      setUser(response.data)
      return response.data
    },
  })

  const login = useCallback((credentials) => {
    return loginMutation.mutateAsync(credentials)
  }, [loginMutation])

  const logout = useCallback(() => {
    return logoutMutation.mutateAsync()
  }, [logoutMutation])

  const updatePreferences = useCallback((newPreferences) => {
    return updatePreferencesMutation.mutateAsync(newPreferences)
  }, [updatePreferencesMutation])

  const updateProfile = useCallback((profileData) => {
    return updateProfileMutation.mutateAsync(profileData)
  }, [updateProfileMutation])

  const value = {
    user,
    isAuthenticated,
    preferences,
    isLoading: userLoading,
    login,
    logout,
    updatePreferences,
    updateProfile,
    setUser,
    setPreferences,
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [firstLoginUsername, setFirstLoginUsername] = useState(null)

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await authApi.getMe()
      setUser(data?.user || null)
      return data?.user || null
    } catch {
      setUser(null)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const completeLogin = (loggedInUser, isFirstLogin = false) => {
    setUser(loggedInUser)
    if (isFirstLogin && loggedInUser?.username) {
      setFirstLoginUsername(loggedInUser.username)
    }
  }

  const dismissFirstLoginModal = () => {
    setFirstLoginUsername(null)
  }

  const loginWithGoogle = () => {
    window.location.href = authApi.getGoogleLoginUrl()
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      setUser(null)
      setFirstLoginUsername(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        firstLoginUsername,
        completeLogin,
        dismissFirstLoginModal,
        loginWithGoogle,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

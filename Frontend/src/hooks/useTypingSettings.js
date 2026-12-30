import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { userApi } from '../services/api'

const STORAGE_KEY = 'speedotype:typing-settings'

const DEFAULT_SETTINGS = {
  difficulty: 'medium',
  track: 'random',
  duration: 60,
  textCase: 'lowercase',
  punctuation: true,
  soundEnabled: false,
}

function readLocalSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function writeLocalSettings(settings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // ignore storage errors
  }
}

export function useTypingSettings() {
  const { isAuthenticated, loading: authLoading } = useAuth()
  const [settings, setSettings] = useState(readLocalSettings)

  // Sync account settings from MongoDB when user logs in
  useEffect(() => {
    if (authLoading || !isAuthenticated) return

    let active = true
    userApi
      .getSettings()
      .then(({ data }) => {
        if (!active || !data?.settings) return
        setSettings((prev) => {
          const merged = { ...prev, ...data.settings }
          writeLocalSettings(merged)
          return merged
        })
      })
      .catch(() => {
        // Keep local settings if request fails
      })

    return () => {
      active = false
    }
  }, [isAuthenticated, authLoading])

  const updateSetting = useCallback(
    (key, value) => {
      setSettings((prev) => {
        const nextValue = typeof value === 'function' ? value(prev[key]) : value
        const next = { ...prev, [key]: nextValue }
        writeLocalSettings(next)

        if (isAuthenticated) {
          userApi.updateSettings({ [key]: nextValue }).catch(() => {})
        }

        return next
      })
    },
    [isAuthenticated]
  )

  return { settings, updateSetting }
}

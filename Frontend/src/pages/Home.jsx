import { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import StatsStrip from '../components/StatsStrip'
import TypingTracks, { DEFAULT_TRACKS } from '../components/TypingTracks'
import FooterBanner from '../components/FooterBanner'
import { statsApi, tracksApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { isAuthenticated, loading: authLoading } = useAuth()
  const [stats, setStats] = useState(null)
  const [statsLoading, setStatsLoading] = useState(false)
  const [statsError, setStatsError] = useState(null)
  const [tracks, setTracks] = useState(DEFAULT_TRACKS)

  useEffect(() => {
    let active = true

    async function fetchTracks() {
      try {
        const { data } = await tracksApi.getTracks()
        if (active && Array.isArray(data?.tracks) && data.tracks.length > 0) {
          setTracks(data.tracks)
        }
      } catch {
        // Keep default tracks when backend is offline
      }
    }

    fetchTracks()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (authLoading || !isAuthenticated) {
      setStats(null)
      setStatsError(null)
      setStatsLoading(false)
      return
    }

    let active = true
    setStatsLoading(true)
    setStatsError(null)

    async function fetchMyStats() {
      try {
        const { data } = await statsApi.getMyStats()
        if (active) {
          setStats(data || null)
        }
      } catch {
        if (active) {
          setStats(null)
          setStatsError(true)
        }
      } finally {
        if (active) setStatsLoading(false)
      }
    }

    fetchMyStats()
    return () => {
      active = false
    }
  }, [isAuthenticated, authLoading])

  return (
    <main>
      <HeroSection />
      <StatsStrip stats={stats} loading={statsLoading} error={statsError} />
      <TypingTracks tracks={tracks} />
      <FooterBanner />
    </main>
  )
}

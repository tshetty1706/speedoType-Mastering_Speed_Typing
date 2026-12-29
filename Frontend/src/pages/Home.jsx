import { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import StatsStrip from '../components/StatsStrip'
import TypingTracks, { DEFAULT_TRACKS } from '../components/TypingTracks'
import FooterBanner from '../components/FooterBanner'
import { statsApi, tracksApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [stats, setStats] = useState(undefined)
  const [statsLoading, setStatsLoading] = useState(false)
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
    if (!isAuthenticated) {
      setStats(undefined)
      return
    }

    let active = true
    setStatsLoading(true)

    async function fetchStats() {
      try {
        const { data } = await statsApi.getStats()
        if (active && data?.stats) {
          setStats(data.stats)
        }
      } catch {
        if (active) setStats(undefined)
      } finally {
        if (active) setStatsLoading(false)
      }
    }

    fetchStats()
    return () => {
      active = false
    }
  }, [isAuthenticated])

  return (
    <main>
      <HeroSection />
      <StatsStrip stats={stats} loading={statsLoading} />
      <TypingTracks tracks={tracks} />
      <FooterBanner />
    </main>
  )
}

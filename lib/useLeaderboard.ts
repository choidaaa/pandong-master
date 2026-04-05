'use client'
import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase'
import type { LeaderboardEntry } from '@/types'

export function useLeaderboard(missionId: string) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  const calcProgress = useCallback((start: number, current: number, target: number) => {
    const total = start - target
    if (total <= 0) return 100
    const done = start - current
    return Math.max(0, Math.min(100, Math.round((done / total) * 100)))
  }, [])

  const fetchAndRank = useCallback(async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from('mission_participants')
      .select('*, profile:profiles(*)')
      .eq('mission_id', missionId)

    if (!data) return

    const ranked = data
      .map(p => ({
        ...p,
        progress: calcProgress(p.start_value, p.current_value, p.target_value),
      }))
      .sort((a, b) => b.progress - a.progress)
      .map((p, i) => ({ ...p, rank: i + 1 })) as LeaderboardEntry[]

    setEntries(ranked)
    setLoading(false)
  }, [missionId, calcProgress])

  useEffect(() => {
    fetchAndRank()

    const supabase = createClient()
    const channel = supabase
      .channel(`leaderboard:${missionId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'mission_participants',
          filter: `mission_id=eq.${missionId}`,
        },
        () => fetchAndRank()
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [missionId, fetchAndRank])

  return { entries, loading, calcProgress }
}

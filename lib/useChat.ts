'use client'
import { useEffect, useState, useRef, useCallback } from 'react'
import { createClient } from '@/lib/supabase'
import type { Message } from '@/types'

export function useChat(missionId: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const supabase = createClient()

    const fetchMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select('*, profile:profiles(*)')
        .eq('mission_id', missionId)
        .order('created_at', { ascending: true })
      if (data) { setMessages(data as Message[]); setLoading(false) }
    }
    fetchMessages()

    const channel = supabase
      .channel(`chat:${missionId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `mission_id=eq.${missionId}` },
        async (payload) => {
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', payload.new.user_id)
            .single()
          setMessages(prev => [...prev, { ...payload.new, profile: data } as Message])
          setTimeout(scrollToBottom, 100)
        }
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [missionId, scrollToBottom])

  const sendMessage = useCallback(async (content: string, imageUrl?: string) => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('messages').insert({
      mission_id: missionId,
      user_id: user.id,
      content: content.trim(),
      image_url: imageUrl ?? null,
    })
  }, [missionId])

  return { messages, loading, sendMessage, bottomRef }
}

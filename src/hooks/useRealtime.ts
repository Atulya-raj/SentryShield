import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/store/useAppStore'

export function useRealtime(propertyId: string) {
  const setUnreadAlerts = useAppStore(s => s.setUnreadAlerts)

  useEffect(() => {
    const supabase = createClient()

    const channel = supabase
      .channel('alerts-realtime')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'alerts',
        filter: `property_id=eq.${propertyId}`,
      }, (payload) => {
        // Increment unread count in a real app or show toast
        console.log('New alert received!', payload)
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [propertyId, setUnreadAlerts])
}

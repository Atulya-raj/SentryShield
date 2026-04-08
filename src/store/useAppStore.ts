import { create } from 'zustand'
import { Mode, OwnerPresence, GridMode, Person, Hardware } from '@/types'
import { MOCK_PEOPLE, MOCK_HARDWARE } from '@/lib/mock-data'
import { createClient } from '@/lib/supabase/client'

interface AppState {
  mode: Mode
  gridMode: GridMode
  ownerPresence: OwnerPresence
  unreadAlerts: number
  notificationPanelOpen: boolean
  userName: string
  people: Person[]
  hardware: Hardware[]
  setMode: (mode: Mode) => void
  setGridMode: (gridMode: GridMode) => void
  setOwnerPresence: (presence: OwnerPresence) => void
  setUnreadAlerts: (count: number) => void
  setNotificationPanelOpen: (open: boolean) => void
  setUserName: (name: string) => void
  addPerson: (person: Person) => void
  updatePerson: (id: string, updates: Partial<Person>) => void
  deletePerson: (id: string) => void
  addHardware: (hw: Hardware) => Promise<void>
  updateHardware: (id: string, updates: Partial<Hardware>) => Promise<void>
  deleteHardware: (id: string) => Promise<void>
  fetchHardware: () => Promise<void>
}

export const useAppStore = create<AppState>((set) => ({
  mode: 'home',
  gridMode: 'standard',
  ownerPresence: 'home',
  unreadAlerts: 3,
  notificationPanelOpen: false,
  userName: "Operator",
  people: MOCK_PEOPLE,
  hardware: MOCK_HARDWARE,
  setMode: (mode) => set({ mode }),
  setGridMode: (gridMode) => set({ gridMode }),
  setOwnerPresence: (ownerPresence) => set({ ownerPresence }),
  setUnreadAlerts: (unreadAlerts) => set({ unreadAlerts }),
  setNotificationPanelOpen: (notificationPanelOpen) => set({ notificationPanelOpen }),
  setUserName: (userName) => set({ userName }),
  addPerson: (person) => set((state) => ({ people: [...state.people, person] })),
  updatePerson: (id, updates) => set((state) => ({
    people: state.people.map(p => p.id === id ? { ...p, ...updates } : p)
  })),
  deletePerson: (id) => set((state) => ({
    people: state.people.filter(p => p.id !== id)
  })),
  addHardware: async (hw) => {
    const supabase = createClient()
    const { error } = await supabase.from('hardware').insert([hw])
    if (!error) {
      set((state) => ({ hardware: [...state.hardware, hw] }))
    } else {
      console.error("Failed to add hardware:", error)
    }
  },
  updateHardware: async (id, updates) => {
    const supabase = createClient()
    const { error } = await supabase.from('hardware').update(updates).eq('id', id)
    if (!error) {
      set((state) => ({
        hardware: state.hardware.map(h => h.id === id ? { ...h, ...updates } : h)
      }))
    } else {
      console.error("Failed to update hardware:", error)
    }
  },
  deleteHardware: async (id) => {
    const supabase = createClient()
    const { error } = await supabase.from('hardware').delete().eq('id', id)
    if (!error) {
      set((state) => ({
        hardware: state.hardware.filter(h => h.id !== id)
      }))
    } else {
      console.error("Failed to delete hardware:", error)
    }
  },
  fetchHardware: async () => {
    const supabase = createClient()
    const { data, error } = await supabase.from('hardware').select('*')
    if (data && !error) {
      // Hydrate with Supabase data only if we found any rows; otherwise keep mock data for presentation
      if (data.length > 0) {
        set({ hardware: data as Hardware[] })
      }
    } else if (error) {
      console.error("Failed to fetch hardware:", error)
    }
  }
}))

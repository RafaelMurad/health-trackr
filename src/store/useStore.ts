import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface HealthData {
  todayWater: number
  todaySteps: number
  todayCalories: number
  currentWeight: number | null
  targetWeight: number | null
  sleepHours: number | null
  mood: number | null
}

interface UIState {
  isSidebarOpen: boolean
  isAddModalOpen: boolean
  activeModal: string | null
  theme: 'light' | 'dark' | 'system'
}

interface AppState extends HealthData, UIState {
  // Health data actions
  setTodayWater: (amount: number) => void
  addWater: (amount: number) => void
  setTodaySteps: (steps: number) => void
  setTodayCalories: (calories: number) => void
  setCurrentWeight: (weight: number) => void
  setTargetWeight: (weight: number) => void
  setSleepHours: (hours: number) => void
  setMood: (mood: number) => void
  resetDailyData: () => void

  // UI actions
  toggleSidebar: () => void
  openAddModal: () => void
  closeAddModal: () => void
  setActiveModal: (modal: string | null) => void
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial health data
      todayWater: 0,
      todaySteps: 0,
      todayCalories: 0,
      currentWeight: null,
      targetWeight: null,
      sleepHours: null,
      mood: null,

      // Initial UI state
      isSidebarOpen: true,
      isAddModalOpen: false,
      activeModal: null,
      theme: 'system',

      // Health data actions
      setTodayWater: (amount) => set({ todayWater: amount }),
      addWater: (amount) =>
        set((state) => ({ todayWater: state.todayWater + amount })),
      setTodaySteps: (steps) => set({ todaySteps: steps }),
      setTodayCalories: (calories) => set({ todayCalories: calories }),
      setCurrentWeight: (weight) => set({ currentWeight: weight }),
      setTargetWeight: (weight) => set({ targetWeight: weight }),
      setSleepHours: (hours) => set({ sleepHours: hours }),
      setMood: (mood) => set({ mood: mood }),
      resetDailyData: () =>
        set({
          todayWater: 0,
          todaySteps: 0,
          todayCalories: 0,
        }),

      // UI actions
      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      openAddModal: () => set({ isAddModalOpen: true }),
      closeAddModal: () => set({ isAddModalOpen: false }),
      setActiveModal: (modal) => set({ activeModal: modal }),
      setTheme: (theme) => set({ theme: theme }),
    }),
    {
      name: 'health-trackr-storage',
      partialize: (state) => ({
        theme: state.theme,
        todayWater: state.todayWater,
        todaySteps: state.todaySteps,
        currentWeight: state.currentWeight,
        targetWeight: state.targetWeight,
      }),
    }
  )
)

export default useStore

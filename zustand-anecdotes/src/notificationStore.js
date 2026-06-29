import { create } from 'zustand'

const useNotificationStore = create((set, get) => ({
  notification: null,
  timeoutId: null,

  actions: {
    showNotification: (message, seconds = 5) => {
      const currentTimeout = get().timeoutId

      if (currentTimeout) {
        clearTimeout(currentTimeout)
      }

      const timeoutId = setTimeout(() => {
        set({
          notification: null,
          timeoutId: null,
        })
      }, seconds * 1000)

      set({
        notification: message,
        timeoutId,
      })
    },
  },
}))

export const useNotification = () =>
  useNotificationStore((state) => state.notification)

export const useNotificationActions = () =>
  useNotificationStore((state) => state.actions)
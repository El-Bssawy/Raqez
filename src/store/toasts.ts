import { create } from 'zustand'
import type { ToastAction, ToastItem } from '../types'
import { uid } from '../lib/utils'

interface ToastStore {
  toasts: ToastItem[]
  push: (
    message: string,
    type?: ToastItem['type'],
    action?: ToastAction,
    duration?: number,
  ) => void
  remove: (id: string) => void
}

export const useToasts = create<ToastStore>((set) => ({
  toasts: [],
  push: (message, type = 'success', action, duration) => {
    const id = uid('t_')
    const life = duration && duration > 0 ? duration : 3600
    set((s) => ({ toasts: [...s.toasts.slice(-3), { id, message, type, action, duration: life }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, life)
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

export const toast = (
  message: string,
  type: ToastItem['type'] = 'success',
  action?: ToastAction,
  duration?: number,
) => useToasts.getState().push(message, type, action, duration)

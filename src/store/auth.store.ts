import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ROLE_PERMISSIONS, type Permission } from '@/constants/permissions'

interface AuthState {
  user: { id: number; username: string; role: string } | null
  token: string | null
  setAuth: (user: AuthState['user'], token: string) => void
  logout: () => void
  hasPermission: (permission: Permission) => boolean
  hasRole: (roles: string[]) => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,

      setAuth: (user, token) => set({ user, token }),

      logout: () => set({ user: null, token: null }),

      hasPermission: permission => {
        const role = get().user?.role
        if (!role) return false
        return ROLE_PERMISSIONS[role]?.includes(permission) ?? false
      },

      hasRole: roles => {
        const role = get().user?.role
        if (!role) return false
        return roles.includes(role)
      },
    }),
    { name: 'auth-storage' },
  ),
)

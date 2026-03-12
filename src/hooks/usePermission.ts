import { useAuthStore } from '@/store/auth.store'
import type { Permission } from '@/constants/permissions'

export function usePermission() {
  const { hasPermission, hasRole, user } = useAuthStore()

  return {
    user,
    role: user?.role,
    can: (permission: Permission) => hasPermission(permission),
    isRole: (roles: string[]) => hasRole(roles),
    isSuperAdmin: () => user?.role === 'super_admin',
    isAdmin: () => user?.role === 'admin',
    isManager: () => user?.role === 'manager',
    isUser: () => user?.role === 'user',
  }
}

import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'
import type { Permission } from '@/constants/permissions'

interface Props {
  children: React.ReactNode
  roles?: string[]
  permission?: Permission
  fallback?: string
}

export default function ProtectedRoute({
  children,
  roles,
  permission,
  fallback = '/403',
}: Props) {
  const { user, hasPermission, hasRole } = useAuthStore()

  if (!user) return <Navigate to="/login" replace />

  if (roles && !hasRole(roles)) return <Navigate to={fallback} replace />

  if (permission && !hasPermission(permission))
    return <Navigate to={fallback} replace />

  return <>{children}</>
}

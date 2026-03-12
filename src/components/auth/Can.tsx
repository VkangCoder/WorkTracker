import { usePermission } from '@/hooks/usePermission'
import type { Permission } from '@/constants/permissions'

interface Props {
  permission?: Permission
  roles?: string[]
  children: React.ReactNode
  fallback?: React.ReactNode
}

export default function Can({
  permission,
  roles,
  children,
  fallback = null,
}: Props) {
  const { can, isRole } = usePermission()

  const allowed = (!permission || can(permission)) && (!roles || isRole(roles))

  return allowed ? <>{children}</> : <>{fallback}</>
}

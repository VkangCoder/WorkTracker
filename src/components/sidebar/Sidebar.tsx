import { useAuthStore } from '@/store/auth.store'
import { darkGray, lightGray } from '@/theme/token/theme.tokens'
import { useTheme } from '@/theme/useTheme'
import { Menu, theme, Typography, type MenuProps } from 'antd'
import Sider from 'antd/es/layout/Sider'
import type { ItemType, SubMenuType } from 'antd/es/menu/interface'
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  FolderKanban,
  History,
  Kanban,
  LayoutDashboard,
  ShieldAlert,
  Users,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

type MenuItem = Required<MenuProps>['items'][number]
type Role = 'super_admin' | 'admin' | 'manager' | 'user'

interface SideBarProps {
  collapsed: boolean
  setCollapsed: (v: boolean) => void
}

const { Title } = Typography

function icon(node: React.ReactNode) {
  return <span className="anticon">{node}</span>
}

function getItem(
  label: React.ReactNode,
  key: React.Key,
  ico?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return { key, icon: ico, children, label } as MenuItem
}

const menuByRole: Record<Role, MenuItem[]> = {
  super_admin: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('Projects', '/projects', icon(<FolderKanban size={16} />)),
    getItem('Tasks', '/tasks', icon(<ClipboardList size={16} />), [
      getItem('Board', '/tasks/board', icon(<Kanban size={14} />)),
      getItem('List', '/tasks/list', icon(<FileText size={14} />)),
    ]),
    getItem('Users', '/users', icon(<Users size={16} />)),
    getItem('Reports', '/reports', icon(<ShieldAlert size={16} />)),
    getItem('Audit Log', '/audit-log', icon(<History size={16} />)),
  ],

  admin: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('Projects', '/projects', icon(<FolderKanban size={16} />)),
    getItem('Tasks', '/tasks', icon(<ClipboardList size={16} />), [
      getItem('Board', '/tasks/board', icon(<Kanban size={14} />)),
      getItem('List', '/tasks/list', icon(<FileText size={14} />)),
    ]),
    getItem('Users', '/users', icon(<Users size={16} />)),
    getItem('Reports', '/reports', icon(<ShieldAlert size={16} />)),
    getItem('Audit Log', '/audit-log', icon(<History size={16} />)),
  ],

  manager: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('My Tasks', '/tasks/my', icon(<ClipboardList size={16} />)),
    getItem('Assign Task', '/tasks/assign', icon(<Kanban size={16} />)),
    getItem('Team', '/team', icon(<Users size={16} />)),
    getItem('Reports', '/reports', icon(<ShieldAlert size={16} />)),
  ],

  user: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('My Tasks', '/tasks', icon(<ClipboardList size={16} />)),
    getItem('Reports', '/reports', icon(<ShieldAlert size={16} />)),
  ],
}

export default function SideBar({ collapsed, setCollapsed }: SideBarProps) {
  const { mode } = useTheme()
  const { token } = theme.useToken()
  const navigate = useNavigate()
  const location = useLocation()

  const role = (useAuthStore(s => s.user?.role) as Role) ?? 'user'

  const isDark = mode === 'dark'
  const bgColor = isDark ? darkGray[100] : lightGray[0]
  const borderColor = token.colorBorder
  const iconColor = token.colorTextSecondary

  const items = menuByRole[role]

  const selectedKeys = [location.pathname]

  const openKeys = (items as ItemType[])
    .filter(
      (item): item is SubMenuType =>
        item !== null &&
        'children' in item &&
        Array.isArray((item as SubMenuType).children) &&
        (item as SubMenuType).children!.some(
          c => c !== null && 'key' in c && c.key === location.pathname,
        ),
    )
    .map(item => item.key as string)
  return (
    <div className="relative group" style={{ height: '100vh' }}>
      <Sider
        width={256}
        collapsedWidth={80}
        collapsible
        collapsed={collapsed}
        trigger={null}
        onCollapse={setCollapsed}
        style={{
          borderRight: `1px solid ${borderColor}`,
          height: '100vh',
        }}>
        {/* Logo */}
        <div
          className={`h-16 flex items-center ${collapsed ? 'justify-center px-4' : 'px-6'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div
              style={{
                width: 36,
                height: 36,
                border: `1px solid ${token.colorBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Kanban size={18} color={isDark ? '#fff' : '#000'} />
            </div>
            {!collapsed && (
              <Title style={{ marginBottom: 0 }} level={5}>
                Work Tracker
              </Title>
            )}
          </div>
        </div>

        <Menu
          mode="inline"
          items={items}
          selectedKeys={selectedKeys}
          defaultOpenKeys={openKeys}
          onClick={({ key }) => navigate(key)}
          style={{ borderRightWidth: 0 }}
        />
      </Sider>

      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute z-50 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
        style={{
          cursor: 'pointer',
          top: '50%',
          right: '-12px',
          transform: 'translateY(-50%)',
          width: 26,
          height: 26,
          backgroundColor: bgColor,
          border: `1px solid ${borderColor}`,
          borderRadius: 4,
          boxShadow: isDark
            ? '0 2px 6px rgba(0,0,0,0.35)'
            : '0 1px 3px rgba(0,0,0,0.04)',
        }}>
        {collapsed ? (
          <ChevronRight
            size={14}
            color={iconColor}
            style={{ pointerEvents: 'none' }}
          />
        ) : (
          <ChevronLeft
            size={14}
            color={iconColor}
            style={{ pointerEvents: 'none' }}
          />
        )}
      </button>
    </div>
  )
}

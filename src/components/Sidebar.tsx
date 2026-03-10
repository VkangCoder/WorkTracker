import { darkGray, lightGray } from '@/theme/token/theme.tokens'
import { useTheme } from '@/theme/useTheme'
import { Menu, theme, Typography, type MenuProps } from 'antd'
import Sider from 'antd/es/layout/Sider'
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  FolderKanban,
  History,
  Kanban,
  LayoutDashboard,
  Settings,
  ShieldAlert,
  Users,
} from 'lucide-react'

type MenuItem = Required<MenuProps>['items'][number]

interface SideBarProps {
  collapsed: boolean
  setCollapsed: (v: boolean) => void
}

type Role = 'super_admin' | 'admin' | 'manager' | 'user'
const currentRole: Role = 'admin'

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

// Menu theo role
const menuByRole: Record<Role, MenuItem[]> = {
  super_admin: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('Projects', '/projects', icon(<FolderKanban size={16} />)),
    getItem('Tasks', '/tasks', icon(<ClipboardList size={16} />), [
      getItem('Board (Kanban)', '/tasks/board', icon(<Kanban size={14} />)),
      getItem('Danh sách', '/tasks/list', icon(<FileText size={14} />)),
    ]),
    getItem('Users', '/users', icon(<Users size={16} />)),
    getItem('Reports', '/reports', icon(<ShieldAlert size={16} />)),
    getItem('Audit Log', '/audit-log', icon(<History size={16} />)),
    getItem('Cài đặt', '/settings', icon(<Settings size={16} />)),
  ],
  admin: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('Projects', '/projects', icon(<FolderKanban size={16} />)),
    getItem('Tasks', '/tasks', icon(<ClipboardList size={16} />), [
      getItem('Board (Kanban)', '/tasks/board', icon(<Kanban size={14} />)),
      getItem('List', '/tasks/list', icon(<FileText size={14} />)),
    ]),
    getItem('Users Management', '/users', icon(<Users size={16} />)),
    getItem('Reports', '/reports', icon(<ShieldAlert size={16} />)),
    getItem('Audit Log', '/audit-log', icon(<History size={16} />)),
  ],
  manager: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('Tasks của tôi', '/tasks/my', icon(<ClipboardList size={16} />)),
    getItem('Giao Task', '/tasks/assign', icon(<Kanban size={16} />)),
    getItem('Team', '/team', icon(<Users size={16} />)),
    getItem('Báo cáo lên Admin', '/reports', icon(<ShieldAlert size={16} />)),
  ],
  user: [
    getItem('Dashboard', '/dashboard', icon(<LayoutDashboard size={16} />)),
    getItem('Task của tôi', '/tasks/my', icon(<ClipboardList size={16} />)),
    getItem('Báo cáo Task', '/reports', icon(<ShieldAlert size={16} />)),
  ],
}

export default function SideBar({ collapsed, setCollapsed }: SideBarProps) {
  const { mode } = useTheme()
  const { token } = theme.useToken()

  const isDark = mode === 'dark'
  const bgColor = isDark ? darkGray[100] : lightGray[0]
  const borderColor = token.colorBorder
  const iconColor = token.colorTextSecondary

  const items = menuByRole[currentRole]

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
          position: 'relative',
        }}>
        {/* Logo */}
        <div
          className={`h-16 flex items-center ${
            collapsed ? 'justify-center px-4' : 'px-6'
          }`}>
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
          defaultSelectedKeys={['/dashboard']}
          mode="inline"
          items={items}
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

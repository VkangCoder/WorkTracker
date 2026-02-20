import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Menu, Typography, type MenuProps } from 'antd'
import Sider from 'antd/es/layout/Sider'
import { Kanban } from 'lucide-react'
import { useState } from 'react'
type MenuItem = Required<MenuProps>['items'][number]

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem
}
const { Title } = Typography

const items: MenuItem[] = [
  getItem('Dash Board', '1', <PieChartOutlined />),
  getItem('Option 2', '2', <DesktopOutlined />),
  getItem('User', 'sub1', <UserOutlined />, [
    getItem('Tom', '3'),
    getItem('Bill', '4'),
    getItem('Alex', '5'),
  ]),
  getItem('Team', 'sub2', <TeamOutlined />, [
    getItem('Team 1', '6'),
    getItem('Team 2', '8'),
  ]),
  getItem('Files', '9', <FileOutlined />),
]

export default function SideBar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div>
      <Sider
        style={{ display: 'flex', flexDirection: 'column' }}
        width={240}
        collapsedWidth={80}
        collapsible
        collapsed={collapsed}
        onCollapse={value => setCollapsed(value)}>
        {/* Logo */}
        <div
          className={`h-16 flex items-center border-b border-slate-100 ${
            collapsed ? 'justify-center px-4' : 'px-6'
          }`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-linear-to-br from-indigo-600 to-indigo-700 flex items-center justify-center">
              <Kanban className="h-5 w-5 text-white" />
            </div>

            {!collapsed && (
              <Title style={{ marginBottom: 0 }} level={5}>
                Work Tracker
              </Title>
            )}
          </div>
        </div>

        <Menu
          style={{ flex: '1 1 0%', borderRightWidth: '0' }}
          defaultSelectedKeys={['1']}
          mode="inline"
          items={items}
        />
      </Sider>
    </div>
  )
}

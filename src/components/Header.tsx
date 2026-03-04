import { useTheme } from '@/theme/useTheme'
import {
  LogoutOutlined,
  MenuOutlined,
  MoonOutlined,
  ProfileOutlined,
  SettingOutlined,
  SunOutlined,
} from '@ant-design/icons'
import {
  Avatar,
  Button,
  Dropdown,
  Grid,
  Space,
  theme,
  Typography,
  type MenuProps,
} from 'antd'
import { Header as HeaderAntd } from 'antd/es/layout/layout'

const { Title, Text } = Typography
const { useBreakpoint } = Grid

export default function Header() {
  const screens = useBreakpoint()
  const { mode, toggleTheme } = useTheme()
  const { token } = theme.useToken()

  const items: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <ProfileOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      key: 'theme',
      icon: mode === 'dark' ? <SunOutlined /> : <MoonOutlined />,
      label: `${mode === 'dark' ? 'Light Mode' : 'Dark Mode'}`,
      onClick: toggleTheme,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
      onClick: () => {},
    },
  ]

  return (
    <HeaderAntd
      style={{
        height: 64,
        background: token.colorBgContainer,
        borderBottom: `1px solid  ${token.colorBorder}`,
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
      {/* Left */}
      <Space size="middle">
        {!screens.lg && <Button type="text" icon={<MenuOutlined />} />}
        <Title level={5} style={{ margin: 0 }}>
          Dashboard
        </Title>
      </Space>

      <Dropdown menu={{ items }} trigger={['click']}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 4,
          }}>
          <Avatar
            style={{
              backgroundColor: 'transparent',
              border: `1px solid ${token.colorBorder}`,
              color: token.colorText,
            }}>
            U
          </Avatar>

          {screens.md && (
            <div style={{ lineHeight: 1.2 }}>
              <Text strong>User</Text>
              <br />
              <Text type="secondary" style={{ fontSize: 12 }}>
                admin@dev.com
              </Text>
            </div>
          )}
        </div>
      </Dropdown>
    </HeaderAntd>
  )
}

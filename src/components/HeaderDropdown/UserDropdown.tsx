import { useTheme } from '@/theme/useTheme'
import {
  LogoutOutlined,
  MoonOutlined,
  ProfileOutlined,
  SettingOutlined,
  SunOutlined,
} from '@ant-design/icons'
import { Avatar, Dropdown, Grid, theme, Typography } from 'antd'
import { useState } from 'react'
import { Item } from './Item'

interface Props {
  onLogout?: () => void
}
const { Text } = Typography

const { useBreakpoint } = Grid

export default function UserDropdown({ onLogout }: Props) {
  const { mode, toggleTheme } = useTheme()
  const screens = useBreakpoint()
  const { token } = theme.useToken()
  const [triggerHover, setTriggerHover] = useState(false)

  return (
    <Dropdown
      trigger={['click']}
      popupRender={() => (
        <div
          style={{
            width: 260,
            background: token.colorBgElevated,
            border: `1px solid ${token.colorBorder}`,
            borderRadius: token.borderRadiusLG,
            boxShadow: token.boxShadowSecondary,
          }}>
          {/* PROFILE */}
          <div
            style={{
              background:
                'linear-gradient(135deg, rgba(102, 126, 234, 0.06), #764ba20a)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: 12,
              borderBottom: `1px solid ${
                mode === 'dark' ? '#3e3933' : '#764ba20a'
              }`,
            }}>
            <Avatar
              style={{
                border: `1px solid ${token.colorBorder}`,
                width: 32,
                height: 32,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontSize: 12,
                fontWeight: 700,
                color: '#fff',
                boxShadow: '0 2px 8px rgba(102,126,234,0.35)',
              }}>
              AN
            </Avatar>

            <div>
              <Text strong>
                Alex Nguyen ({<p style={{ display: 'inline' }}>Admin</p>})
              </Text>
              <br />
              <Text type="secondary">alex@email.com</Text>
            </div>
          </div>

          {/* ACTIONS */}
          <div style={{ padding: '4px 6px', position: 'relative' }}>
            <Item icon={<ProfileOutlined />} label="Profile" />

            <Item
              icon={<SettingOutlined />}
              label={'Setting'}
              onClick={toggleTheme}
            />

            <Item
              icon={mode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
              label={mode === 'dark' ? 'Light Mode' : 'Dark Mode'}
              onClick={toggleTheme}
            />

            <Item
              danger
              icon={<LogoutOutlined />}
              label="Logout"
              onClick={onLogout}
            />
          </div>
        </div>
      )}>
      <div
        onMouseEnter={() => setTriggerHover(true)}
        onMouseLeave={() => setTriggerHover(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          cursor: 'pointer',
          padding: '4px 8px',
          borderRadius: token.borderRadius,
          background: triggerHover ? token.colorBgTextHover : 'transparent',
          transition: 'background 0.15s ease',
        }}>
        <Avatar
          style={{
            // background: "transparent",
            background: `linear-gradient(135deg, #667eea, #764ba2)`,
            border: `1px solid ${token.colorBorder}`,
            color: '#fff',
          }}>
          A
        </Avatar>

        {screens.md && (
          <div style={{ lineHeight: 1.2 }}>
            <Text strong>Alex Nguyen</Text>
            <br />
            <span style={{ fontSize: 11, fontWeight: 500, color: '#7c776d' }}>
              ● Admin
            </span>
          </div>
        )}
      </div>
    </Dropdown>
  )
}

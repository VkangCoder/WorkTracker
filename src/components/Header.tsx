import { MenuOutlined } from '@ant-design/icons'
import { Button, Grid, message, Space, theme, Typography } from 'antd'
import { Header as HeaderAntd } from 'antd/es/layout/layout'
import { useNavigate } from 'react-router-dom'
import UserDropdown from './HeaderDropdown/UserDropdown'

const { Title } = Typography
const { useBreakpoint } = Grid

export default function Header() {
  const navigate = useNavigate()

  const screens = useBreakpoint()
  const { token } = theme.useToken()

  const handleLogOut = async () => {
    await new Promise(r => setTimeout(r, 2000))
    message.success('Logout success')
    navigate('/login')
  }

  return (
    <>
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
          <Title level={5} style={{ margin: 0 }}></Title>
        </Space>
        <UserDropdown onLogout={handleLogOut} />
      </HeaderAntd>
    </>
  )
}

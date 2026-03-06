import { MenuOutlined } from "@ant-design/icons";
import { Button, Grid, Space, theme, Typography } from "antd";
import { Header as HeaderAntd } from "antd/es/layout/layout";
import UserDropdown from "./HeaderDropdown/UserDropdown";

const { Title } = Typography;
const { useBreakpoint } = Grid;

export default function Header() {
  const screens = useBreakpoint();
  const { token } = theme.useToken();

  return (
    <HeaderAntd
      style={{
        height: 64,
        background: token.colorBgContainer,
        borderBottom: `1px solid  ${token.colorBorder}`,
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Left */}
      <Space size="middle">
        {!screens.lg && <Button type="text" icon={<MenuOutlined />} />}
        <Title level={5} style={{ margin: 0 }}>
          Dashboard
        </Title>
      </Space>
      <UserDropdown />
    </HeaderAntd>
  );
}

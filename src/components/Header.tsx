import { useTheme } from "@/theme/useTheme";
import {
  LogoutOutlined,
  MenuOutlined,
  MoonOutlined,
  ProfileOutlined,
  SettingOutlined,
  SunOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Card,
  Divider,
  Dropdown,
  Grid,
  Space,
  theme,
  Typography,
  type MenuProps,
} from "antd";
import { Header as HeaderAntd } from "antd/es/layout/layout";
import {
  ChevronRight,
  Settings2,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

export default function Header() {
  const screens = useBreakpoint();
  const { mode, toggleTheme } = useTheme();
  const { token } = theme.useToken();

  const items: MenuProps["items"] = [
    {
      key: "profile",
      icon: <ProfileOutlined />,
      label: "Profile",
      children: [
        {
          key: "role-superadmin",
          label: "SuperAdmin",
          icon: <ShieldCheck size={16} color="#f59e0b" />,
        },
        {
          key: "role-admin",
          label: "Admin",
          icon: <Settings2 size={16} color="#3b82f6" />,
        },
        {
          key: "role-manager",
          label: "Manager",
          icon: <Users size={16} color="#10b981" strokeWidth={2} />,
        },
        {
          key: "role-user",
          label: "User",
          icon: <User size={16} color="#6366f1" strokeWidth={2} />,
        },
      ],
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings",
    },
    {
      key: "theme",
      icon: mode === "dark" ? <SunOutlined /> : <MoonOutlined />,
      label: `${mode === "dark" ? "Light Mode" : "Dark Mode"}`,
      onClick: toggleTheme,
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      danger: true,
      onClick: () => {},
    },
  ];

  // const content = (
  //   <Card
  //     style={{
  //       width: 280,
  //       boxShadow: token.boxShadowSecondary,
  //       borderRadius: token.borderRadiusLG,
  //     }}
  //     styles={{ body: { padding: 12 } }}
  //   >
  //     <div
  //       style={{
  //         marginBottom: 12,
  //         fontWeight: 600,
  //         color: token.colorTextDescription,
  //       }}
  //     >
  //       Setting
  //     </div>

  //     {/* <Space orientation="vertical" style={{ width: "100%" }} size={4}>
        
  //     </Space> */}
  //     <div>
  //       {items.map((role: any) => (
  //         <div
  //           key={role!.key}
  //           className="custom-menu-item"
  //           style={{
  //             display: "flex",
  //             alignItems: "center",
  //             padding: "10px",
  //             borderRadius: "8px",
  //             cursor: "pointer",
  //             transition: "all 0.3s",
  //             justifyContent: "space-between",
  //           }}
  //         >
  //           <Space size={12}>
  //             {role!.icon}
  //             <div>
  //               <div style={{ fontWeight: 500 }}>{role!.key}</div>
  //               <div
  //                 style={{ fontSize: "12px", color: token.colorTextTertiary }}
  //               >
  //                 {role!.desc}
  //               </div>
  //             </div>
  //           </Space>
  //           <ChevronRight size={14} color="#ccc" />
  //         </div>
  //       ))}
  //     </div>

  //     <Divider style={{ margin: "12px 0" }} />

  //     <div style={{ padding: "4px 10px", color: "#ff4d4f", cursor: "pointer" }}>
  //       Đăng xuất
  //     </div>
  //   </Card>
  // );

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

      <Dropdown
        // popupRender={() => content}
        menu={{ items }}
        trigger={["click"]}
        placement="topLeft"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor: "pointer",
            padding: "4px 8px",
            borderRadius: 4,
          }}
        >
          <Avatar
            style={{
              backgroundColor: "transparent",
              border: `1px solid ${token.colorBorder}`,
              color: token.colorText,
            }}
          >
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
  );
}

import { darkGray, lightGray } from "@/theme/token/theme.tokens";
import { useTheme } from "@/theme/useTheme";
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Menu, theme, Typography, type MenuProps } from "antd";
import Sider from "antd/es/layout/Sider";
import { ChevronLeft, ChevronRight, Kanban } from "lucide-react";
type MenuItem = Required<MenuProps>["items"][number];

interface SideBarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}
const { Title } = Typography;

const items: MenuItem[] = [
  getItem("Dash Board", "1", <PieChartOutlined />),
  getItem("Option 2", "2", <DesktopOutlined />),
  getItem("User", "sub1", <UserOutlined />, [
    getItem("Tom", "3"),
    getItem("Bill", "4"),
    getItem("Alex", "5"),
  ]),
  getItem("Team", "sub2", <TeamOutlined />, [
    getItem("Team 1", "6"),
    getItem("Team 2", "8"),
  ]),
  getItem("Files", "9", <FileOutlined />),
];

export default function SideBar({ collapsed, setCollapsed }: SideBarProps) {
  const { mode } = useTheme();
  const { token } = theme.useToken();

  const isDark = mode === "dark";

  const bgColor = isDark ? darkGray[100] : lightGray[0];
  const borderColor = token.colorBorder;
  const iconColor = token.colorTextSecondary;

  return (
    <div
      className="relative group"
      style={{ position: "relative", height: "100vh" }}
    >
      <Sider
        width={256}
        collapsedWidth={80}
        collapsible
        collapsed={collapsed}
        trigger={null}
        onCollapse={(value) => setCollapsed(value)}
        style={{
          borderRight: `1px solid `,
          height: "100vh",
          position: "relative",
          top: 0,
          left: 0,
        }}
      >
        {/* Logo */}
        <div
          className={`h-16 flex items-center  ${
            collapsed ? "justify-center px-4" : "px-6"
          }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div
              style={{
                width: 36,
                height: 36,
                border: `1px solid ${token.colorBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
              }}
            >
              <Kanban color={`${mode === "dark" ? "#fff" : "#000"}`} />
            </div>

            {!collapsed && (
              <Title style={{ marginBottom: 0 }} level={5}>
                Work Tracker
              </Title>
            )}
          </div>
        </div>

        <Menu
          defaultSelectedKeys={["1"]}
          mode="inline"
          items={items}
          style={{
            flex: "1 1 0%",
            borderRightWidth: "0",
            position: "relative",
          }}
        />
      </Sider>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute z-50 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
        style={{
          cursor: "pointer",
          top: "50%",
          right: "-12px",
          transform: "translateY(-50%)",
          width: 26,
          height: 26,
          backgroundColor: bgColor,
          border: `1px solid ${borderColor}`,
          borderRadius: 4,
          boxShadow: isDark
            ? "0 2px 6px rgba(0,0,0,0.35)"
            : "0 1px 3px rgba(0,0,0,0.04)",
        }}
      >
        {collapsed ? (
          <ChevronRight
            size={14}
            color={iconColor}
            className="transition-colors duration-200"
            style={{ pointerEvents: "none" }}
          />
        ) : (
          <ChevronLeft
            size={14}
            color={iconColor}
            className="transition-colors duration-200"
            style={{ pointerEvents: "none" }}
          />
        )}
      </button>
    </div>
  );
}

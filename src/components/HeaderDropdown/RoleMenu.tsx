import { theme } from "antd";
import { Item } from "./Item";

interface Role {
  key: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

interface Props {
  roles: Role[];
}

export default function RoleMenu({ roles }: Props) {
  const { token } = theme.useToken();

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: "100%",
        marginRight: 6,
        width: 180,
        background: token.colorBgElevated,
        border: `1px solid ${token.colorBorder}`,
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowSecondary,
        padding: 4,
      }}
    >
      {roles.map((role) => (
        <Item
          key={role.key}
          icon={role.icon}
          label={role.label}
          onClick={role.onClick}
        />
      ))}
    </div>
  );
}

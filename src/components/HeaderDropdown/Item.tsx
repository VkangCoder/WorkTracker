import { Button, theme } from "antd";

interface Props {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
  onClick?: () => void;
}

export function Item({ icon, label, danger, onClick }: Props) {
  const { token } = theme.useToken();

  return (
    <Button
      type="text"
      danger={danger}
      // icon={icon}
      onClick={onClick}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 8,
        height: 34,
        paddingInline: 10,
        borderRadius: token.borderRadius,
      }}
    >
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon}
        {label}
      </span>

    </Button>
  );
}

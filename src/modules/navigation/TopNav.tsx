import { IconBell, IconUserCircle } from "@tabler/icons-react";

type TopNavProps = {
  workspaceName: string;
  contextLabel?: string;
};

export function TopNav({ workspaceName, contextLabel = "Organization workspace" }: TopNavProps) {
  return (
    <div className="topnav-content">
      <div className="topnav-left">
        <strong>{workspaceName}</strong>
      </div>
      <div className="topnav-right">
        <span className="topnav-trial">{contextLabel}</span>
        <IconBell size={16} className="icon-16" />
        <IconUserCircle size={20} className="icon-20" />
      </div>
    </div>
  );
}

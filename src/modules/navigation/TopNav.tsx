import { IconBell, IconHelpCircle, IconSettings, IconUserCircle } from "@tabler/icons-react";

type TopNavProps = {
  workspaceName: string;
  trialLabel?: string;
};

export function TopNav({ workspaceName, trialLabel = "11 days left in trial" }: TopNavProps) {
  return (
    <div className="topnav-content">
      <div className="topnav-left">
        <strong>{workspaceName}</strong>
      </div>
      <div className="topnav-right">
        <span className="topnav-trial">{trialLabel}</span>
        <button className="topnav-upgrade" type="button">
          Upgrade
        </button>
        <IconHelpCircle size={16} className="icon-16" />
        <IconBell size={16} className="icon-16" />
        <IconSettings size={16} className="icon-16" />
        <IconUserCircle size={20} className="icon-20" />
      </div>
    </div>
  );
}

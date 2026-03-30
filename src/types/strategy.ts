export type StrategicTierId = "tier1" | "tier2" | "tier3" | "tier4" | "tier5";

export type ChecklistState = "completed" | "active" | "upcoming";

export type SidebarIcon =
  | "dashboard"
  | "analysis"
  | "campaigns"
  | "broadcasts"
  | "transactional"
  | "deliveries"
  | "people"
  | "customObjects"
  | "segments"
  | "activity"
  | "data"
  | "content"
  | "default";

export type SidebarItem = {
  id: string;
  label: string;
  href: string;
  icon: SidebarIcon;
  active?: boolean;
};

export type SidebarSection = {
  id: string;
  title?: string;
  items: SidebarItem[];
};

export type TierDefinition = {
  id: StrategicTierId;
  label: string;
  title: string;
  description: string;
};

export type TierMapping = {
  id: string;
  tierId: StrategicTierId;
  nodeId: string;
  nodeLabel: string;
  rollsUpTo: string;
};

export type DiagramNode = {
  id: string;
  label: string;
  lane: "source" | "center" | "target";
  active?: boolean;
};

export type DiagramEdge = {
  from: string;
  to: string;
  state: "active" | "potential";
};

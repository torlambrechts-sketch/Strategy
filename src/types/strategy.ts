export type StrategicTierId = "tier1" | "tier2" | "tier3" | "tier4" | "tier5";

export type ChecklistState = "completed" | "active" | "upcoming";

export type SidebarIcon =
  | "home"
  | "tiers"
  | "objectives"
  | "initiatives"
  | "kpis"
  | "organization"
  | "members"
  | "teams"
  | "departments"
  | "relationships"
  | "settings"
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

export type StrategicTierRecord = {
  id: string;
  organizationId: string;
  tierId: StrategicTierId;
  title: string;
  description: string | null;
  parentId: string | null;
  ownerUserId: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type TierTraceRecord = {
  tier5Id: string;
  tier5Title: string;
  tier4Id: string | null;
  tier4Title: string | null;
  tier3Id: string | null;
  tier3Title: string | null;
  tier2Id: string | null;
  tier2Title: string | null;
  tier1Id: string | null;
  tier1Title: string | null;
};

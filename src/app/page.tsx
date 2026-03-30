import { SetupChecklist, type ChecklistItem } from "@/modules/checklist/SetupChecklist";
import { SidebarNav } from "@/modules/navigation/SidebarNav";
import { TopNav } from "@/modules/navigation/TopNav";
import type { SidebarSection } from "@/modules/navigation/types";
import { StrategicNodeDiagram } from "@/modules/strategy/StrategicNodeDiagram";
import { TierThreadPanel } from "@/modules/strategy/TierThreadPanel";
import { AppShellTemplate } from "@/template/AppShellTemplate";
import type { TierDefinition, TierMapping } from "@/types/strategy";

const sidebarSections: SidebarSection[] = [
  {
    id: "overview",
    title: "Journeys",
    items: [
      { id: "dashboard", label: "Dashboard", href: "#", icon: "dashboard" },
      { id: "analysis", label: "Analysis", href: "#", icon: "analysis" },
    ],
  },
  {
    id: "messaging",
    items: [
      { id: "campaigns", label: "Campaigns", href: "#", icon: "campaigns" },
      { id: "broadcasts", label: "Broadcasts", href: "#", icon: "broadcasts" },
      { id: "transactional", label: "Transactional", href: "#", icon: "transactional" },
      { id: "deliveries", label: "Deliveries & Drafts", href: "#", icon: "deliveries" },
    ],
  },
  {
    id: "alignment",
    items: [
      { id: "people", label: "People", href: "#", icon: "people" },
      {
        id: "custom-objects",
        label: "Custom Objects",
        href: "#",
        icon: "customObjects",
        active: true,
      },
      { id: "segments", label: "Segments", href: "#", icon: "segments" },
    ],
  },
];

const checklist: ChecklistItem[] = [
  {
    id: "create-account",
    title: "Create your account",
    status: "completed",
    description: "Workspace identity and purpose are already configured.",
  },
  {
    id: "add-people",
    title: "Add people",
    status: "active",
    description: "Map leadership and department roles to business objectives.",
  },
  {
    id: "create-first-message",
    title: "Create your first message",
    status: "upcoming",
    description: "Define communication strategy linked to active initiatives.",
  },
  {
    id: "setup-channels",
    title: "Set up messaging channels",
    status: "upcoming",
    description: "Connect channels and resource allocations.",
  },
];

const tiers: TierDefinition[] = [
  {
    id: "tier1",
    label: "Tier 1",
    title: "Corporate Purpose",
    description: "Vision, mission, and core values.",
  },
  {
    id: "tier2",
    label: "Tier 2",
    title: "Strategic Goals",
    description: "Long-range qualitative outcomes.",
  },
  {
    id: "tier3",
    label: "Tier 3",
    title: "Business Objectives",
    description: "Measurable outcomes with accountable roles.",
  },
  {
    id: "tier4",
    label: "Tier 4",
    title: "Strategies & Initiatives",
    description: "Programs and projects to achieve objectives.",
  },
  {
    id: "tier5",
    label: "Tier 5",
    title: "Action Plans & KPIs",
    description: "Operational metrics, tasks, and resources.",
  },
];

const tierMapping: TierMapping[] = [
  {
    id: "map-tier5",
    tierId: "tier5",
    nodeId: "kpi-onboarding",
    nodeLabel: "Onboarding completion rate 89%",
    rollsUpTo: "Improves activation objective",
  },
  {
    id: "map-tier4",
    tierId: "tier4",
    nodeId: "init-activation",
    nodeLabel: "Activation uplift initiative",
    rollsUpTo: "Supports Product-Led Growth objective",
  },
  {
    id: "map-tier3",
    tierId: "tier3",
    nodeId: "obj-growth",
    nodeLabel: "Q2 activation +15%",
    rollsUpTo: "Serves customer retention strategic goal",
  },
  {
    id: "map-tier2",
    tierId: "tier2",
    nodeId: "goal-retention",
    nodeLabel: "Increase customer retention",
    rollsUpTo: "Advances mission of durable customer outcomes",
  },
  {
    id: "map-tier1",
    tierId: "tier1",
    nodeId: "purpose",
    nodeLabel: "Mission: Build enduring customer value",
    rollsUpTo: "Corporate north star",
  },
];

export default function HomePage() {
  return (
    <AppShellTemplate
      topbar={<TopNav workspaceName="HeiTuva Strategy Studio" />}
      sidebar={<SidebarNav sections={sidebarSections} />}
    >
      <div className="page-grid">
        <SetupChecklist
          title="Your Setup List"
          subtitle="Get your account ready to send strategy-aligned operations."
          items={checklist}
        />
        <StrategicNodeDiagram
          title="Review your tier alignment connection"
          caption="Every operational metric should trace directly into strategic intent."
          nodes={[
            { id: "people", label: "People", lane: "source", active: true },
            { id: "kpi", label: "KPI Metric", lane: "source", active: true },
            { id: "initiative", label: "Initiative", lane: "center", active: true },
            { id: "objective", label: "Objective", lane: "target", active: true },
            { id: "goal", label: "Strategic Goal", lane: "target", active: false },
          ]}
          edges={[
            { from: "people", to: "initiative", state: "active" },
            { from: "kpi", to: "initiative", state: "active" },
            { from: "initiative", to: "objective", state: "active" },
            { from: "initiative", to: "goal", state: "potential" },
          ]}
        />
      </div>
      <TierThreadPanel tiers={tiers} mapping={tierMapping} />
    </AppShellTemplate>
  );
}

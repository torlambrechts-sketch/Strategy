import { SidebarNav } from "@/modules/navigation/SidebarNav";
import { TopNav } from "@/modules/navigation/TopNav";
import type { SidebarSection } from "@/modules/navigation/types";
import type {
  Department,
  MembershipRole,
  OrganizationInvite,
  OrganizationMembership,
  Team,
  TeamDepartmentRelationship,
} from "@/types/organization";
import { StrategicNodeDiagram } from "@/modules/strategy/StrategicNodeDiagram";
import { TierThreadPanel } from "@/modules/strategy/TierThreadPanel";
import { OrganizationWorkspace } from "@/modules/organization/OrganizationWorkspace";
import { AppShellTemplate } from "@/template/AppShellTemplate";
import type { TierDefinition, TierMapping } from "@/types/strategy";

const sidebarSections: SidebarSection[] = [
  {
    id: "strategy",
    title: "Strategy",
    items: [
      { id: "home", label: "Dashboard", href: "#", icon: "home", active: true },
      { id: "tiers", label: "5-Tier Framework", href: "#", icon: "tiers" },
      { id: "objectives", label: "Business Objectives", href: "#", icon: "objectives" },
      { id: "initiatives", label: "Initiatives", href: "#", icon: "initiatives" },
      { id: "kpis", label: "Action Plans & KPIs", href: "#", icon: "kpis" },
    ],
  },
  {
    id: "organization",
    title: "Organization",
    items: [
      { id: "organization", label: "Organization Profile", href: "#", icon: "organization" },
      { id: "members", label: "Members & Roles", href: "#", icon: "members" },
      { id: "teams", label: "Teams", href: "#", icon: "teams" },
      { id: "departments", label: "Departments", href: "#", icon: "departments" },
      { id: "relationships", label: "Relationships", href: "#", icon: "relationships" },
    ],
  },
  {
    id: "workspace",
    title: "Workspace",
    items: [
      { id: "settings", label: "Settings", href: "#", icon: "settings" },
    ],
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

const organizationMembers: OrganizationMembership[] = [
  {
    id: "member-1",
    organizationId: "org-heituva",
    userId: "user-owner",
    userEmail: "owner@heituva.com",
    userFullName: "Ari Founder",
    role: "owner",
    createdAt: "2026-03-30T00:00:00.000Z",
  },
  {
    id: "member-2",
    organizationId: "org-heituva",
    userId: "user-manager",
    userEmail: "ops@heituva.com",
    userFullName: "Noor Operations",
    role: "manager",
    createdAt: "2026-03-30T00:00:00.000Z",
  },
];

const organizationInvites: OrganizationInvite[] = [
  {
    id: "invite-1",
    organizationId: "org-heituva",
    email: "analyst@heituva.com",
    role: "member",
    invitedBy: "user-owner",
    status: "pending",
    expiresAt: "2026-04-30T00:00:00.000Z",
    createdAt: "2026-03-30T00:00:00.000Z",
  },
];

const organizationTeams: Team[] = [
  {
    id: "team-growth",
    organizationId: "org-heituva",
    name: "Growth Team",
    description: "Owns activation KPIs and onboarding campaigns.",
    createdAt: "2026-03-30T00:00:00.000Z",
  },
];

const organizationDepartments: Department[] = [
  {
    id: "dept-revenue",
    organizationId: "org-heituva",
    name: "Revenue Operations",
    description: "Aligns GTM process to strategic goals.",
    createdAt: "2026-03-30T00:00:00.000Z",
  },
];

const organizationRelationships: TeamDepartmentRelationship[] = [
  {
    id: "rel-1",
    organizationId: "org-heituva",
    userId: "user-manager",
    teamId: "team-growth",
    teamName: "Growth Team",
    departmentId: "dept-revenue",
    departmentName: "Revenue Operations",
    relationshipType: "belongs_to",
    createdAt: "2026-03-30T00:00:00.000Z",
  },
];

export default function HomePage() {
  return (
    <>
      <AppShellTemplate
        topbar={<TopNav workspaceName="HeiTuva Strategy Studio" contextLabel="Organization workspace" />}
        sidebar={<SidebarNav sections={sidebarSections} />}
      >
        <section className="panel auth-panel">
          <div className="panel-header">
            <h2 className="section-title">Organization registration & login</h2>
            <p className="section-caption">
              Register with organization name + slug, then log in with email. Supabase email registration
              and confirmation flows are wired through API routes.
            </p>
          </div>
          <div className="panel-body auth-grid">
            <form className="auth-form stack-sm" action="/api/auth/register" method="post">
              <h3>Create organization account</h3>
              <label>
                Organization name
                <input className="input" name="organizationName" placeholder="HeiTuva Inc." required />
              </label>
              <label>
                Organization slug
                <input className="input" name="organizationSlug" placeholder="heituva" required />
              </label>
              <label>
                Full name
                <input className="input" name="fullName" placeholder="Ari Founder" required />
              </label>
              <label>
                Work email
                <input className="input" name="email" type="email" placeholder="owner@heituva.com" required />
              </label>
              <label>
                Password
                <input className="input" name="password" type="password" required />
              </label>
              <button className="button-primary" type="submit">
                Register organization
              </button>
            </form>
            <form className="auth-form stack-sm" action="/api/auth/login" method="post">
              <h3>Sign in to organization</h3>
              <label>
                Organization slug
                <input className="input" name="organizationSlug" placeholder="heituva" required />
              </label>
              <label>
                Email
                <input className="input" name="email" type="email" placeholder="user@heituva.com" required />
              </label>
              <label>
                Password
                <input className="input" name="password" type="password" required />
              </label>
              <button className="button-primary" type="submit">
                Sign in
              </button>
            </form>
          </div>
        </section>

        <OrganizationWorkspace
          members={organizationMembers}
          invites={organizationInvites}
          teams={organizationTeams}
          departments={organizationDepartments}
          relationships={organizationRelationships}
          availableRoles={["owner", "admin", "manager", "member", "viewer"] satisfies MembershipRole[]}
        />

        <div className="page-grid">
          <StrategicNodeDiagram
            title="5-tier strategic thread"
            caption="Each Tier 5 KPI is visually traceable to Tier 1 corporate purpose."
            nodes={[
              { id: "kpi", label: "Tier 5: KPI", lane: "source", active: true },
              { id: "action", label: "Tier 5: Action Plan", lane: "source", active: true },
              { id: "initiative", label: "Tier 4: Initiative", lane: "center", active: true },
              { id: "objective", label: "Tier 3: Business Objective", lane: "target", active: true },
              { id: "goal", label: "Tier 2: Strategic Goal", lane: "target", active: true },
              { id: "purpose", label: "Tier 1: Corporate Purpose", lane: "target", active: true },
            ]}
            edges={[
              { from: "kpi", to: "initiative", state: "active" },
              { from: "action", to: "initiative", state: "active" },
              { from: "initiative", to: "objective", state: "active" },
              { from: "objective", to: "goal", state: "active" },
              { from: "goal", to: "purpose", state: "active" },
            ]}
          />
        </div>

        <TierThreadPanel tiers={tiers} mapping={tierMapping} />
      </AppShellTemplate>
    </>
  );
}

export type MembershipRole = "owner" | "admin" | "manager" | "member" | "viewer";

export type Organization = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
};

export type OrganizationMembership = {
  id: string;
  organizationId: string;
  userId: string;
  userEmail?: string | null;
  userFullName?: string | null;
  role: MembershipRole;
  createdAt: string;
};

export type OrganizationInvite = {
  id: string;
  organizationId: string;
  email: string;
  role: MembershipRole;
  status: "pending" | "accepted" | "revoked";
  invitedBy: string | null;
  expiresAt: string | null;
  createdAt: string;
};

export type Team = {
  id: string;
  organizationId: string;
  name: string;
  description: string | null;
  createdAt: string;
};

export type Department = {
  id: string;
  organizationId: string;
  name: string;
  description: string | null;
  createdAt: string;
};

export type TeamDepartmentRelationship = {
  id: string;
  organizationId: string;
  userId: string;
  teamId: string | null;
  departmentId: string | null;
  relationshipType: string;
  teamName?: string | null;
  departmentName?: string | null;
  createdAt: string;
};

export type OrganizationSnapshot = {
  organization: Organization | null;
  memberships: OrganizationMembership[];
  invites: OrganizationInvite[];
  teams: Team[];
  departments: Department[];
  relationships: TeamDepartmentRelationship[];
};

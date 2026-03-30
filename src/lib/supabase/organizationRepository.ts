import { supabase } from "./config";
import type {
  Department,
  MembershipRole,
  Organization,
  OrganizationInvite,
  OrganizationMembership,
  Team,
  TeamDepartmentRelationship,
} from "@/types/organization";

type OrganizationRow = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
};

type MembershipRow = {
  id: string;
  organization_id: string;
  user_id: string;
  role: MembershipRole;
  user_email: string | null;
  user_full_name: string | null;
  created_at: string;
};

type InviteRow = {
  id: string;
  organization_id: string;
  email: string;
  role: MembershipRole;
  invited_by: string;
  status: OrganizationInvite["status"];
  expires_at: string;
  created_at: string;
};

type TeamRow = {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  created_at: string;
};

type DepartmentRow = {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  created_at: string;
};

type RelationshipRow = {
  id: string;
  organization_id: string;
  user_id: string;
  team_id: string | null;
  team_name: string | null;
  department_id: string | null;
  department_name: string | null;
  relationship_type: string | null;
  created_at: string;
};

type FetchOrganizationSnapshotResult = {
  organization: Organization | null;
  memberships: OrganizationMembership[];
  invites: OrganizationInvite[];
  teams: Team[];
  departments: Department[];
  relationships: TeamDepartmentRelationship[];
};

export async function fetchOrganizationBySlug(slug: string): Promise<Organization | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("organizations")
    .select("id, name, slug, created_at")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  const row = data as OrganizationRow;
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    createdAt: row.created_at,
  };
}

export async function createOrganization(input: {
  name: string;
  slug: string;
}): Promise<Organization | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("organizations")
    .insert({
      name: input.name,
      slug: input.slug,
    })
    .select("id, name, slug, created_at")
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as OrganizationRow;
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    createdAt: row.created_at,
  };
}

export async function createOrganizationMembership(input: {
  organizationId: string;
  userId: string;
  role: MembershipRole;
}): Promise<OrganizationMembership | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("organization_memberships")
    .insert({
      organization_id: input.organizationId,
      user_id: input.userId,
      role: input.role,
    })
    .select("id, organization_id, user_id, role, user_email, user_full_name, created_at")
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as MembershipRow;
  return {
    id: row.id,
    organizationId: row.organization_id,
    userId: row.user_id,
    role: row.role,
    userEmail: row.user_email,
    userFullName: row.user_full_name,
    createdAt: row.created_at,
  };
}

export async function fetchOrganizationSnapshot(
  organizationId: string,
): Promise<FetchOrganizationSnapshotResult> {
  if (!supabase) {
    return {
      organization: null,
      memberships: [],
      invites: [],
      teams: [],
      departments: [],
      relationships: [],
    };
  }

  const [
    orgResult,
    membershipsResult,
    invitesResult,
    teamsResult,
    departmentsResult,
    relationshipsResult,
  ] = await Promise.all([
    supabase
      .from("organizations")
      .select("id, name, slug, created_at")
      .eq("id", organizationId)
      .maybeSingle(),
    supabase
      .from("organization_memberships")
      .select("id, organization_id, user_id, role, user_email, user_full_name, created_at")
      .eq("organization_id", organizationId),
    supabase
      .from("organization_invites")
      .select("id, organization_id, email, role, invited_by, status, expires_at, created_at")
      .eq("organization_id", organizationId),
    supabase
      .from("teams")
      .select("id, organization_id, name, description, created_at")
      .eq("organization_id", organizationId),
    supabase
      .from("departments")
      .select("id, organization_id, name, description, created_at")
      .eq("organization_id", organizationId),
    supabase
      .from("user_relationships")
      .select("id, organization_id, user_id, team_id, team_name, department_id, department_name, relationship_type, created_at")
      .eq("organization_id", organizationId),
  ]);

  const organization =
    orgResult.error || !orgResult.data
      ? null
      : ({
          id: (orgResult.data as OrganizationRow).id,
          name: (orgResult.data as OrganizationRow).name,
          slug: (orgResult.data as OrganizationRow).slug,
          createdAt: (orgResult.data as OrganizationRow).created_at,
        } satisfies Organization);

  const memberships = membershipsResult.error
    ? []
    : ((membershipsResult.data ?? []) as MembershipRow[]).map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        userId: row.user_id,
        role: row.role,
        userEmail: row.user_email,
        userFullName: row.user_full_name,
        createdAt: row.created_at,
      }));

  const invites = invitesResult.error
    ? []
    : ((invitesResult.data ?? []) as InviteRow[]).map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        email: row.email,
        role: row.role,
        invitedBy: row.invited_by,
        status: row.status,
        expiresAt: row.expires_at,
        createdAt: row.created_at,
      }));

  const teams = teamsResult.error
    ? []
    : ((teamsResult.data ?? []) as TeamRow[]).map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        name: row.name,
        description: row.description,
        createdAt: row.created_at,
      }));

  const departments = departmentsResult.error
    ? []
    : ((departmentsResult.data ?? []) as DepartmentRow[]).map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        name: row.name,
        description: row.description,
        createdAt: row.created_at,
      }));

  const relationships = relationshipsResult.error
    ? []
    : ((relationshipsResult.data ?? []) as RelationshipRow[]).map((row) => ({
        id: row.id,
        organizationId: row.organization_id,
        userId: row.user_id,
        teamId: row.team_id,
        teamName: row.team_name,
        departmentId: row.department_id,
        departmentName: row.department_name,
        relationshipType: row.relationship_type ?? "belongs_to",
        createdAt: row.created_at,
      }));

  return {
    organization,
    memberships,
    invites,
    teams,
    departments,
    relationships,
  };
}

export async function createInvite(input: {
  organizationId: string;
  email: string;
  role: MembershipRole;
  invitedBy: string;
  expiresAt: string;
}): Promise<OrganizationInvite | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("organization_invites")
    .insert({
      organization_id: input.organizationId,
      email: input.email,
      role: input.role,
      invited_by: input.invitedBy,
      expires_at: input.expiresAt,
      status: "pending",
    })
    .select("id, organization_id, email, role, invited_by, status, expires_at, created_at")
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as InviteRow;
  return {
    id: row.id,
    organizationId: row.organization_id,
    email: row.email,
    role: row.role,
    invitedBy: row.invited_by,
    status: row.status,
    expiresAt: row.expires_at,
    createdAt: row.created_at,
  };
}

export async function deleteInvite(inviteId: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase.from("organization_invites").delete().eq("id", inviteId);
  return !error;
}

export async function updateMembershipRole(
  membershipId: string,
  role: MembershipRole,
): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase
    .from("organization_memberships")
    .update({ role })
    .eq("id", membershipId);
  return !error;
}

export async function removeMembership(membershipId: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase.from("organization_memberships").delete().eq("id", membershipId);
  return !error;
}

export async function createTeam(input: {
  organizationId: string;
  name: string;
  description?: string;
}): Promise<Team | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("teams")
    .insert({
      organization_id: input.organizationId,
      name: input.name,
      description: input.description ?? null,
    })
    .select("id, organization_id, name, description, created_at")
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as TeamRow;
  return {
    id: row.id,
    organizationId: row.organization_id,
    name: row.name,
    description: row.description,
    createdAt: row.created_at,
  };
}

export async function deleteTeam(teamId: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase.from("teams").delete().eq("id", teamId);
  return !error;
}

export async function createDepartment(input: {
  organizationId: string;
  name: string;
  description?: string;
}): Promise<Department | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("departments")
    .insert({
      organization_id: input.organizationId,
      name: input.name,
      description: input.description ?? null,
    })
    .select("id, organization_id, name, description, created_at")
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as DepartmentRow;
  return {
    id: row.id,
    organizationId: row.organization_id,
    name: row.name,
    description: row.description,
    createdAt: row.created_at,
  };
}

export async function deleteDepartment(departmentId: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase.from("departments").delete().eq("id", departmentId);
  return !error;
}

export async function createRelationship(input: {
  organizationId: string;
  userId: string;
  relationshipType?: string;
  teamId?: string | null;
  departmentId?: string | null;
}): Promise<TeamDepartmentRelationship | null> {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("user_relationships")
    .insert({
      organization_id: input.organizationId,
      user_id: input.userId,
      relationship_type: input.relationshipType ?? "belongs_to",
      team_id: input.teamId ?? null,
      department_id: input.departmentId ?? null,
    })
    .select("id, organization_id, user_id, team_id, team_name, department_id, department_name, relationship_type, created_at")
    .single();

  if (error || !data) {
    return null;
  }

  const row = data as RelationshipRow;
  return {
    id: row.id,
    organizationId: row.organization_id,
    userId: row.user_id,
    teamId: row.team_id,
    teamName: row.team_name,
    departmentId: row.department_id,
    departmentName: row.department_name,
    relationshipType: row.relationship_type ?? "belongs_to",
    createdAt: row.created_at,
  };
}

export async function deleteRelationship(relationshipId: string): Promise<boolean> {
  if (!supabase) {
    return false;
  }

  const { error } = await supabase.from("user_relationships").delete().eq("id", relationshipId);
  return !error;
}

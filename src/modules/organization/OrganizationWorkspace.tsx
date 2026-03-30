"use client";

import { useState } from "react";
import type {
  Department,
  MembershipRole,
  OrganizationInvite,
  OrganizationMembership,
  Team,
  TeamDepartmentRelationship,
} from "@/types/organization";

type OrganizationWorkspaceProps = {
  members: OrganizationMembership[];
  invites: OrganizationInvite[];
  teams: Team[];
  departments: Department[];
  relationships: TeamDepartmentRelationship[];
  availableRoles?: MembershipRole[];
};

const roles: MembershipRole[] = ["owner", "admin", "manager", "member", "viewer"];

export function OrganizationWorkspace({
  members,
  invites,
  teams,
  departments,
  relationships,
  availableRoles = roles,
}: OrganizationWorkspaceProps) {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<MembershipRole>("member");
  const [teamName, setTeamName] = useState("");
  const [departmentName, setDepartmentName] = useState("");

  return (
    <section className="org-workspace panel">
      <header className="panel-header">
        <h2 className="section-title">Organization & access</h2>
        <p className="section-caption">
          Invite users, manage roles, and maintain team-to-department relationships.
        </p>
      </header>

      <div className="panel-body org-grid">
        <article className="org-card">
          <h3>Invite users</h3>
          <div className="form-row">
            <input
              value={inviteEmail}
              onChange={(event) => setInviteEmail(event.target.value)}
              placeholder="name@company.com"
              className="text-input"
            />
            <select
              value={inviteRole}
              onChange={(event) => setInviteRole(event.target.value as MembershipRole)}
              className="text-input"
            >
              {availableRoles.map((role) => (
                <option value={role} key={role}>
                  {role}
                </option>
              ))}
            </select>
            <button type="button" className="button-primary">
              Send invite
            </button>
          </div>
          <ul className="simple-list">
            {invites.map((invite) => (
              <li key={invite.id}>
                <span>{invite.email}</span>
                <small>{invite.role}</small>
              </li>
            ))}
          </ul>
        </article>

        <article className="org-card">
          <h3>Members & roles</h3>
          <ul className="simple-list">
            {members.map((member) => (
              <li key={member.id}>
                <span>{member.userFullName ?? member.userEmail ?? member.userId}</span>
                <small>{member.role}</small>
              </li>
            ))}
          </ul>
        </article>

        <article className="org-card">
          <h3>Teams</h3>
          <div className="form-row">
            <input
              value={teamName}
              onChange={(event) => setTeamName(event.target.value)}
              placeholder="Create team"
              className="text-input"
            />
            <button type="button" className="button-secondary">
              Add
            </button>
          </div>
          <ul className="simple-list">
            {teams.map((team) => (
              <li key={team.id}>
                <span>{team.name}</span>
                <small>{team.description ?? "No description"}</small>
              </li>
            ))}
          </ul>
        </article>

        <article className="org-card">
          <h3>Departments</h3>
          <div className="form-row">
            <input
              value={departmentName}
              onChange={(event) => setDepartmentName(event.target.value)}
              placeholder="Create department"
              className="text-input"
            />
            <button type="button" className="button-secondary">
              Add
            </button>
          </div>
          <ul className="simple-list">
            {departments.map((department) => (
              <li key={department.id}>
                <span>{department.name}</span>
                <small>{department.description ?? "No description"}</small>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="panel-body">
        <article className="org-card">
          <h3>Team ↔ Department relationships</h3>
          <ul className="simple-list">
            {relationships.map((relationship) => (
              <li key={relationship.id}>
                <span>
                  {relationship.teamName ?? relationship.teamId} →{" "}
                  {relationship.departmentName ?? relationship.departmentId}
                </span>
                <small>{relationship.relationshipType}</small>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

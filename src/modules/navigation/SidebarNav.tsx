import Link from "next/link";
import {
  IconBuilding,
  IconBuildingSkyscraper,
  IconChartArrowsVertical,
  IconChartDots3,
  IconChecklist,
  IconChevronDown,
  IconHierarchy2,
  IconHome2,
  IconLink,
  IconListDetails,
  IconSettings,
  IconTopologyStar3,
  IconUsersGroup,
} from "@tabler/icons-react";
import type { SidebarSection } from "./types";

type SidebarNavProps = {
  sections: SidebarSection[];
};

export function SidebarNav({ sections }: SidebarNavProps) {
  return (
    <nav aria-label="Primary">
      {sections.map((section) => (
        <div key={section.id} style={{ marginBottom: 16 }}>
          <button
            type="button"
            style={{
              width: "100%",
              border: "none",
              background: "transparent",
              fontSize: 12,
              color: "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 6,
              padding: 0,
              cursor: "default",
            }}
          >
            <span>{section.title ?? "Menu"}</span>
            <IconChevronDown size={14} />
          </button>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {section.items.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="sidebar-link"
                data-active={item.active ? "true" : "false"}
                style={{ color: item.active ? "#1f2c2d" : "var(--text-primary)" }}
              >
                {iconFor(item.icon)}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

function iconFor(icon: SidebarSection["items"][number]["icon"]) {
  const size = 16;
  switch (icon) {
    case "home":
      return <IconHome2 size={size} stroke={1.8} />;
    case "tiers":
      return <IconHierarchy2 size={size} stroke={1.8} />;
    case "objectives":
      return <IconChecklist size={size} stroke={1.8} />;
    case "initiatives":
      return <IconListDetails size={size} stroke={1.8} />;
    case "kpis":
      return <IconChartDots3 size={size} stroke={1.8} />;
    case "organization":
      return <IconBuildingSkyscraper size={size} stroke={1.8} />;
    case "members":
      return <IconUsersGroup size={size} stroke={1.8} />;
    case "teams":
      return <IconTopologyStar3 size={size} stroke={1.8} />;
    case "departments":
      return <IconBuilding size={size} stroke={1.8} />;
    case "relationships":
      return <IconLink size={size} stroke={1.8} />;
    case "settings":
      return <IconSettings size={size} stroke={1.8} />;
    case "default":
      return <IconChartArrowsVertical size={size} stroke={1.8} />;
    default:
      return <IconChartDots3 size={size} stroke={1.8} />;
  }
}

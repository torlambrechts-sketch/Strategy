import Link from "next/link";
import {
  IconActivityHeartbeat,
  IconBroadcast,
  IconChartDots,
  IconChecklist,
  IconChevronDown,
  IconDashboard,
  IconDatabaseImport,
  IconFileAnalytics,
  IconLayoutDashboard,
  IconMessageCircle2,
  IconMessageDots,
  IconMessages,
  IconShape,
  IconTargetArrow,
  IconUsers,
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
    case "dashboard":
      return <IconLayoutDashboard size={size} stroke={1.8} />;
    case "analysis":
      return <IconFileAnalytics size={size} stroke={1.8} />;
    case "campaigns":
      return <IconMessages size={size} stroke={1.8} />;
    case "broadcasts":
      return <IconBroadcast size={size} stroke={1.8} />;
    case "transactional":
      return <IconMessageCircle2 size={size} stroke={1.8} />;
    case "deliveries":
      return <IconMessageDots size={size} stroke={1.8} />;
    case "people":
      return <IconUsers size={size} stroke={1.8} />;
    case "customObjects":
      return <IconShape size={size} stroke={1.8} />;
    case "segments":
      return <IconTargetArrow size={size} stroke={1.8} />;
    case "activity":
      return <IconActivityHeartbeat size={size} stroke={1.8} />;
    case "data":
      return <IconDatabaseImport size={size} stroke={1.8} />;
    case "content":
      return <IconChecklist size={size} stroke={1.8} />;
    case "default":
      return <IconDashboard size={size} stroke={1.8} />;
    default:
      return <IconChartDots size={size} stroke={1.8} />;
  }
}

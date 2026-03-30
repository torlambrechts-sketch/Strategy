import { IconCircleCheck, IconCircleDashedCheck, IconCircleDot } from "@tabler/icons-react";

export type ChecklistStatus = "completed" | "active" | "upcoming";

export type ChecklistItem = {
  id: string;
  title: string;
  status: ChecklistStatus;
  description?: string;
};

type SetupChecklistProps = {
  title: string;
  subtitle?: string;
  items: ChecklistItem[];
};

function statusIcon(status: ChecklistStatus) {
  if (status === "completed") {
    return IconCircleCheck;
  }

  if (status === "active") {
    return IconCircleDot;
  }

  return IconCircleDashedCheck;
}

export function SetupChecklist({ title, subtitle, items }: SetupChecklistProps) {
  return (
    <section className="panel checklist">
      <header>
        <h3 className="section-title">{title}</h3>
        {subtitle ? <p className="section-caption">{subtitle}</p> : null}
      </header>
      <ul className="checklist-list">
        {items.map((item) => {
          const IconComponent = statusIcon(item.status);
          return (
            <li key={item.id} className={`checklist-item checklist-item--${item.status}`}>
              <span className="checklist-icon-wrap" aria-hidden>
                <IconComponent size={16} className="checklist-icon" />
              </span>
              <div>
                <p className="checklist-label">{item.title}</p>
                {item.description ? (
                  <p className="checklist-description">{item.description}</p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

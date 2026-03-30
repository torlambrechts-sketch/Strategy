import type { ReactNode } from "react";

type AppShellTemplateProps = {
  topbar: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
};

export function AppShellTemplate({ topbar, sidebar, children }: AppShellTemplateProps) {
  return (
    <div className="app-shell">
      <header className="app-topbar">{topbar}</header>
      <div className="app-body">
        <aside className="app-sidebar">{sidebar}</aside>
        <main className="app-main">{children}</main>
      </div>
    </div>
  );
}

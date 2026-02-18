import { SideNav } from './SideNav';
import { theme } from '../styles/theme';

export const DashboardShell = ({ nav, page, onSelect, accentColor, user, onLogout, title, subtitle, children }) => (
  <div style={{ display: "flex", minHeight: "100vh" }}>
    <SideNav
      items={nav}
      active={page}
      onSelect={onSelect}
      accentColor={accentColor}
      userName={user.name}
      userRole={user.role}
      avatar={user.avatar}
      onLogout={onLogout}
    />
    <div style={{ flex: 1, padding: 32, overflowY: "auto", minHeight: "100vh", background: theme.bg }}>
      {/* Page Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 24, fontWeight: 700, fontFamily: theme.fontDisplay }}>
          {nav.find(n => n.id === page)?.icon}&nbsp;
          {nav.find(n => n.id === page)?.label}
        </div>
        {subtitle && <div style={{ color: theme.muted, fontSize: 13, marginTop: 4 }}>{subtitle}</div>}
      </div>
      <div className="fadeUp">{children}</div>
    </div>
  </div>
);

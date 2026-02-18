import { theme } from '../styles/theme';

export const SideNav = ({ items, active, onSelect, accentColor, userName, userRole, avatar, onLogout }) => (
  <div style={{
    width: 240, background: theme.surface, borderRight: `1px solid ${theme.border}`,
    display: "flex", flexDirection: "column", minHeight: "100vh", flexShrink: 0, position: "sticky", top: 0,
  }}>
    {/* Logo */}
    <div style={{ padding: "24px 20px", borderBottom: `1px solid ${theme.border}` }}>
      <div style={{ fontFamily: theme.fontDisplay, fontSize: 24, fontWeight: 900 }}>
        <span style={{ color: accentColor }}>Pay</span>
        <span style={{ color: theme.text }}>Zuno</span>
      </div>
      <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>Education Finance Platform</div>
    </div>

    {/* User Info */}
    <div style={{ padding: "16px 20px", borderBottom: `1px solid ${theme.border}`, display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
        background: accentColor + "25", border: `2px solid ${accentColor}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, fontWeight: 700, color: accentColor,
      }}>{avatar}</div>
      <div style={{ overflow: "hidden" }}>
        <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{userName}</div>
        <div style={{ fontSize: 11, color: theme.muted, textTransform: "capitalize" }}>{userRole} Portal</div>
      </div>
    </div>

    {/* Nav Items */}
    <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
      {items.map(item => (
        <div key={item.id} onClick={() => onSelect(item.id)} style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
          borderRadius: 10, marginBottom: 4, cursor: "pointer",
          background:   active === item.id ? accentColor + "20" : "transparent",
          color:        active === item.id ? accentColor : theme.muted,
          fontWeight:   active === item.id ? 600 : 400,
          fontSize:     14,
          border:       active === item.id ? `1px solid ${accentColor}40` : "1px solid transparent",
        }}>
          <span style={{ fontSize: 18 }}>{item.icon}</span>
          {item.label}
        </div>
      ))}
    </nav>

    {/* Logout */}
    <div style={{ padding: "16px 12px", borderTop: `1px solid ${theme.border}` }}>
      <div onClick={onLogout} style={{
        display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
        borderRadius: 10, cursor: "pointer", color: theme.muted, fontSize: 14,
      }}>
        <span style={{ fontSize: 18 }}>🚪</span> Sign Out
      </div>
    </div>
  </div>
);

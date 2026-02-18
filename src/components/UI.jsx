import { theme } from '../styles/theme';

// ─── Button ───────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, variant = "primary", size = "md", disabled, style: sx }) => {
  const sizes    = { sm: "6px 14px", md: "10px 24px", lg: "14px 36px" };
  const fontSz   = { sm: 13, md: 14, lg: 15 };
  const variants = {
    primary: { background: theme.accent,  color: "#fff", border: "none" },
    ghost:   { background: "transparent", color: theme.accent, border: `1px solid ${theme.accent}` },
    danger:  { background: theme.red,     color: "#fff", border: "none" },
    gold:    { background: theme.gold,    color: "#000", border: "none" },
    green:   { background: theme.green,   color: "#fff", border: "none" },
    purple:  { background: theme.purple,  color: "#fff", border: "none" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: sizes[size], borderRadius: 8, fontFamily: theme.fontBody,
      fontWeight: 600, fontSize: fontSz[size], cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1, ...variants[variant], ...sx,
    }}>{children}</button>
  );
};

// ─── Card ─────────────────────────────────────────────────────────────────────
export const Card = ({ children, style: sx, glow, accentColor }) => (
  <div style={{
    background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 16, padding: 24,
    ...(glow ? { boxShadow: `0 0 40px ${(accentColor || theme.accent)}20` } : {}),
    ...sx,
  }}>{children}</div>
);

// ─── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({ children, color = theme.accent }) => (
  <span style={{
    background: color + "20", color, border: `1px solid ${color}40`,
    borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600,
  }}>{children}</span>
);

// ─── StatCard ─────────────────────────────────────────────────────────────────
export const StatCard = ({ label, value, sub, color = theme.accent, icon }) => (
  <Card style={{ flex: 1, minWidth: 160 }}>
    <div style={{ color: theme.muted, fontSize: 12, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span>{label}</span>
      {icon && <span style={{ fontSize: 20 }}>{icon}</span>}
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: theme.fontDisplay }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: theme.muted, marginTop: 4 }}>{sub}</div>}
  </Card>
);

// ─── Input ────────────────────────────────────────────────────────────────────
export const Input = ({ label, type = "text", value, onChange, placeholder, icon }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ fontSize: 13, color: theme.muted, display: "block", marginBottom: 6 }}>{label}</label>}
    <div style={{ position: "relative" }}>
      {icon && (
        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>
          {icon}
        </span>
      )}
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: "100%", padding: `10px ${icon ? 36 : 12}px`, background: theme.surfaceHigh,
          border: `1px solid ${theme.border}`, borderRadius: 8, color: theme.text,
          fontSize: 14, fontFamily: theme.fontBody, outline: "none",
        }} />
    </div>
  </div>
);

// ─── Table ────────────────────────────────────────────────────────────────────
export const Table = ({ headers, rows }) => (
  <div style={{ overflowX: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
      <thead>
        <tr style={{ borderBottom: `1px solid ${theme.border}` }}>
          {headers.map(h => (
            <th key={h} style={{ padding: "10px 12px", textAlign: "left", color: theme.muted, fontWeight: 600, fontSize: 12 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: `1px solid ${theme.border}10`, background: i % 2 === 0 ? "transparent" : theme.surfaceHigh + "60" }}>
            {row.map((cell, j) => (
              <td key={j} style={{ padding: "12px 12px", verticalAlign: "middle" }}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─── ProgressBar ──────────────────────────────────────────────────────────────
export const ProgressBar = ({ value, max = 100, color = theme.accent }) => (
  <div style={{ background: theme.border, borderRadius: 4, height: 6, overflow: "hidden", flex: 1 }}>
    <div style={{ width: `${Math.min((value / max) * 100, 100)}%`, height: "100%", background: color, borderRadius: 4 }} />
  </div>
);

// ─── AlertBanner ─────────────────────────────────────────────────────────────
export const AlertBanner = ({ icon, title, subtitle, color = theme.gold, action, actionLabel }) => (
  <div style={{
    background: color + "15", border: `1px solid ${color}40`, borderRadius: 12,
    padding: 16, marginBottom: 24, display: "flex", gap: 12, alignItems: "center",
  }}>
    <span style={{ fontSize: 22 }}>{icon}</span>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 600, color }}>{title}</div>
      {subtitle && <div style={{ fontSize: 13, color: theme.muted }}>{subtitle}</div>}
    </div>
    {action && <Btn onClick={action} variant="gold" size="sm">{actionLabel}</Btn>}
  </div>
);

import { theme, ROLE_COLORS } from '../styles/theme';
import { Badge } from '../components/UI';

const roles = [
  { id: "student", label: "Student",       icon: "🎓", color: ROLE_COLORS.student, desc: "Apply for semester loans, track EMIs & repayments" },
  { id: "college", label: "College Admin",  icon: "🏛️", color: ROLE_COLORS.college, desc: "Manage applications, fee collections & certificates" },
  { id: "nbfc",    label: "NBFC Manager",  icon: "🏦", color: ROLE_COLORS.nbfc,    desc: "Review, sanction & monitor loan portfolio" },
  { id: "admin",   label: "PayZuno Admin", icon: "⚡", color: ROLE_COLORS.admin,   desc: "Platform oversight, analytics & partner management" },
];

export const LandingPage = ({ onLogin }) => (
  <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
    {/* Hero */}
    <div style={{
      background: `radial-gradient(ellipse 80% 60% at 50% -20%, ${theme.accent}15, transparent)`,
      padding: "80px 40px", textAlign: "center", borderBottom: `1px solid ${theme.border}`,
    }}>
      <div style={{ fontFamily: theme.fontDisplay, fontSize: 64, fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}>
        <span style={{ color: theme.accent }}>Pay</span>Zuno
      </div>
      <div style={{ fontSize: 20, color: theme.muted, maxWidth: 600, margin: "0 auto 8px", fontWeight: 300 }}>
        India's first semester-wise education financing platform for Tier-3 engineering students
      </div>
      <div style={{ fontSize: 14, color: theme.muted, marginBottom: 24 }}>
        Capital-Light · NBFC-Powered · Certificate-Backed · AI-Underwritten
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <Badge color={theme.accent}>Capital-Light Model</Badge>
        <Badge color={theme.green}>NBFC Partnership</Badge>
        <Badge color={theme.gold}>Certificate-Backed</Badge>
        <Badge color={theme.purple}>AI Risk Engine</Badge>
      </div>
    </div>

    {/* Stats Bar */}
    <div style={{ display: "flex", justifyContent: "center", gap: 60, padding: "28px 40px", borderBottom: `1px solid ${theme.border}`, flexWrap: "wrap" }}>
      {[
        ["₹48K",  "Avg. Loan/Semester"],
        ["5 Mo",  "EMI Tenure"],
        ["2–3%",  "Expected Delinquency"],
        ["8–12%", "NBFC Interest Rate"],
        ["₹900",  "Contribution Margin"],
      ].map(([v, l]) => (
        <div key={l} style={{ textAlign: "center" }}>
          <div style={{ fontFamily: theme.fontDisplay, fontSize: 30, fontWeight: 700, color: theme.accent }}>{v}</div>
          <div style={{ fontSize: 12, color: theme.muted }}>{l}</div>
        </div>
      ))}
    </div>

    {/* Portal Cards */}
    <div style={{ flex: 1, padding: "56px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontFamily: theme.fontDisplay, fontSize: 28, fontWeight: 700 }}>Access Your Portal</div>
        <div style={{ color: theme.muted, fontSize: 14, marginTop: 6 }}>Select your role to sign in</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, maxWidth: 1000, margin: "0 auto" }}>
        {roles.map(r => (
          <div key={r.id} onClick={() => onLogin(r.id)} style={{
            background: theme.surface, border: `1px solid ${theme.border}`,
            borderRadius: 20, padding: 32, cursor: "pointer", textAlign: "center",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = r.color; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 24px 48px ${r.color}20`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ fontSize: 44, marginBottom: 14 }}>{r.icon}</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: r.color, marginBottom: 8 }}>{r.label}</div>
            <div style={{ fontSize: 13, color: theme.muted, lineHeight: 1.5 }}>{r.desc}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Footer */}
    <div style={{ padding: "20px 40px", borderTop: `1px solid ${theme.border}`, textAlign: "center", fontSize: 12, color: theme.muted }}>
      © 2025 PayZuno · Telangana Pilot · Built for Inclusive Education Finance
    </div>
  </div>
);

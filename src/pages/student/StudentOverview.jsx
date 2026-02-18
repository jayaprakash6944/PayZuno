import { theme } from '../../styles/theme';
import { StatCard, Card, Badge, ProgressBar, AlertBanner, Btn } from '../../components/UI';
import { studentLoans } from '../../data/mockData';

export const StudentOverview = () => (
  <div>
    <AlertBanner
      icon="⚠️"
      title="EMI Due: ₹9,000 on 5th February 2025"
      subtitle="Pay on time to stay eligible for your Semester 3 loan disbursement"
      color={theme.gold}
      actionLabel="Pay Now"
      action={() => alert("Redirecting to payment gateway...")}
    />

    {/* Stats Row */}
    <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
      <StatCard label="Total Borrowed"  value="₹90,000" sub="Across 2 semesters"  color={theme.accent} icon="💰" />
      <StatCard label="Amount Repaid"   value="₹36,000" sub="8 EMIs cleared"       color={theme.green}  icon="✅" />
      <StatCard label="Outstanding"     value="₹54,000" sub="6 EMIs remaining"     color={theme.gold}   icon="⏳" />
      <StatCard label="PayZuno Score"   value="742"     sub="+12 this semester"    color={theme.purple} icon="📊" />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {/* Loan Progress */}
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Loan Progress by Semester</div>
        {studentLoans.map(l => (
          <div key={l.sem} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, fontSize: 14 }}>
              <span style={{ fontWeight: 500 }}>{l.sem} — {l.amount}</span>
              <Badge color={l.status === "Closed" ? theme.green : l.status === "Active" ? theme.accent : theme.muted}>
                {l.status}
              </Badge>
            </div>
            <ProgressBar value={l.paid} max={l.total} color={l.status === "Closed" ? theme.green : theme.accent} />
            <div style={{ fontSize: 11, color: theme.muted, marginTop: 4 }}>{l.paid}/{l.total} EMIs completed • {l.emi}/month</div>
          </div>
        ))}
      </Card>

      {/* Academic Standing */}
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Academic Standing</div>
        {[
          ["CGPA",         "7.8 / 10", theme.accent],
          ["Active Backlogs", "0",      theme.green],
          ["Attendance",   "82%",       theme.gold],
          ["Loan Eligibility", "✓ Eligible", theme.green],
          ["Next Sem Loan", "₹48,000 (Approved)", theme.accent],
        ].map(([l, v, c]) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 14 }}>
            <span style={{ color: theme.muted }}>{l}</span>
            <span style={{ color: c, fontWeight: 600 }}>{v}</span>
          </div>
        ))}
      </Card>
    </div>
  </div>
);

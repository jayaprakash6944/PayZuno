import { theme } from '../../styles/theme';
import { Card, Badge, StatCard, Table, ProgressBar, Btn } from '../../components/UI';
import { loanPipeline, nbfcCollections, nbfcPartners } from '../../data/mockData';

// ─── Overview ─────────────────────────────────────────────────────────────────
export const NbfcOverview = () => (
  <div>
    <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
      <StatCard label="Total Deployed"    value="₹1.06 Cr" sub="248 active loans"   color={theme.gold}   icon="💰" />
      <StatCard label="Interest Earned"   value="₹8.4L"   sub="9.5% avg rate"      color={theme.green}  icon="📈" />
      <StatCard label="Delinquency Rate"  value="2.1%"    sub="Target < 3%"         color={theme.accent} icon="🛡️" />
      <StatCard label="Pending Sanctions" value="4"       sub="In pipeline"         color={theme.purple} icon="⏳" />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Portfolio Health</div>
        {[
          ["Standard Assets",        "94.2%", theme.green],
          ["Special Mention (SMA0)", "3.7%",  theme.gold],
          ["SMA1 (31-60 days)",      "1.6%",  theme.gold],
          ["NPA (90+ days)",         "0.5%",  theme.red],
        ].map(([l, v, c]) => (
          <div key={l} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>{l}</span><span style={{ color: c, fontWeight: 600 }}>{v}</span>
            </div>
            <ProgressBar value={parseFloat(v)} max={100} color={c} />
          </div>
        ))}
      </Card>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Ready to Sanction</div>
        {loanPipeline.filter(p => p.status === "Ready to Sanction").map((p, i) => (
          <div key={i} style={{ background: theme.surfaceHigh, borderRadius: 12, padding: 14, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: theme.muted }}>{p.college} · {p.sem} · ₹{p.amount.toLocaleString()}</div>
                <div style={{ fontSize: 12, color: theme.gold, marginTop: 2 }}>Risk Score: {p.score}/100</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Btn variant="gold" size="sm">Sanction</Btn>
                <Btn variant="ghost" size="sm">Review</Btn>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  </div>
);

// ─── Loan Pipeline ────────────────────────────────────────────────────────────
export const NbfcPipeline = () => (
  <Card>
    <div style={{ fontWeight: 700, marginBottom: 16 }}>Loan Application Pipeline</div>
    <Table
      headers={["Applicant", "College", "Semester", "Amount", "Risk Score", "Status", "Actions"]}
      rows={loanPipeline.map(p => [
        p.name, p.college, p.sem,
        `₹${p.amount.toLocaleString()}`,
        <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 100 }}>
          <ProgressBar value={p.score} max={100} color={p.score >= 75 ? theme.green : p.score >= 65 ? theme.gold : theme.red} />
          <span style={{ fontSize: 12, minWidth: 24 }}>{p.score}</span>
        </div>,
        <Badge color={p.status === "Ready to Sanction" ? theme.green : p.status === "Under Review" ? theme.gold : theme.muted}>
          {p.status}
        </Badge>,
        <div style={{ display: "flex", gap: 6 }}>
          <Btn variant="gold" size="sm" disabled={p.status !== "Ready to Sanction"}>Sanction</Btn>
          <Btn variant="ghost" size="sm">Details</Btn>
        </div>,
      ])}
    />
  </Card>
);

// ─── Portfolio ────────────────────────────────────────────────────────────────
export const NbfcPortfolio = () => (
  <div>
    <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
      <StatCard label="Outstanding Principal" value="₹89.2L" sub="Net of repayments"  color={theme.gold}   />
      <StatCard label="Accrued Interest"      value="₹8.4L"  sub="Current FY"         color={theme.green}  />
      <StatCard label="Total Borrowers"       value="248"    sub="Across 3 colleges"   color={theme.accent} />
    </div>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Portfolio by College</div>
      <Table
        headers={["College", "Students", "Deployed", "Recovered", "Outstanding", "DPD Rate"]}
        rows={[
          ["MLRIT", "178", "₹74.2L", "₹32.5L", "₹41.7L", <Badge color={theme.green}>1.8%</Badge>],
          ["VJIT",  "42",  "₹18.6L", "₹7.2L",  "₹11.4L", <Badge color={theme.gold}>3.2%</Badge>],
          ["GRIET", "28",  "₹13.4L", "₹5.1L",  "₹8.3L",  <Badge color={theme.green}>2.1%</Badge>],
        ]}
      />
    </Card>
  </div>
);

// ─── Risk Monitor ─────────────────────────────────────────────────────────────
export const NbfcRisk = () => (
  <div>
    <div style={{ background: theme.red + "15", border: `1px solid ${theme.red}40`, borderRadius: 12, padding: 16, marginBottom: 20 }}>
      <div style={{ fontWeight: 700, color: theme.red, marginBottom: 4 }}>⚠️ 2 Students in Active Default</div>
      <div style={{ fontSize: 13, color: theme.muted }}>Arjun Nair, Kiran Babu — 2+ months EMI overdue. Certificate hold is active. Settlement discussions initiated.</div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Risk Score Distribution</div>
        {[
          ["Excellent (80-100)", 142, theme.green],
          ["Good (65-79)",       82,  theme.accent],
          ["Watch (50-64)",      18,  theme.gold],
          ["High Risk (<50)",    6,   theme.red],
        ].map(([l, n, c]) => (
          <div key={l} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>{l}</span><span style={{ color: c }}>{n} students</span>
            </div>
            <ProgressBar value={n} max={248} color={c} />
          </div>
        ))}
      </Card>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Recovery Actions</div>
        {[
          { name: "Arjun Nair",  days: 61, action: "Certificate Hold + Counseling Call", status: "In Progress" },
          { name: "Kiran Babu",  days: 45, action: "Second EMI Warning Issued",           status: "Pending"     },
        ].map((r, i) => (
          <div key={i} style={{ background: theme.surfaceHigh, borderRadius: 10, padding: 14, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: theme.red }}>{r.days} DPD</div>
                <div style={{ fontSize: 12, color: theme.muted, marginTop: 4 }}>{r.action}</div>
              </div>
              <Badge color={r.status === "In Progress" ? theme.gold : theme.muted}>{r.status}</Badge>
            </div>
          </div>
        ))}
      </Card>
    </div>
  </div>
);

// ─── Settlements ──────────────────────────────────────────────────────────────
export const NbfcSettlements = () => (
  <Card>
    <div style={{ fontWeight: 700, marginBottom: 16 }}>PayZuno → NBFC Settlement Schedule</div>
    <Table
      headers={["Settlement Date", "Description", "Amount", "Status"]}
      rows={nbfcCollections.map(c => [
        c.date, c.desc, c.amount,
        <Badge color={c.status === "Settled" ? theme.green : theme.gold}>{c.status}</Badge>,
      ])}
    />
  </Card>
);

// ─── Analytics ────────────────────────────────────────────────────────────────
export const NbfcAnalytics = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Monthly Collections vs Target</div>
      {[
        ["Oct 2024", 220000, 220000],
        ["Nov 2024", 216000, 220000],
        ["Dec 2024", 218000, 220000],
        ["Jan 2025", 223200, 222000],
      ].map(([m, actual, target]) => (
        <div key={m} style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
            <span>{m}</span>
            <span style={{ color: actual >= target ? theme.green : theme.red }}>₹{(actual / 100000).toFixed(2)}L</span>
          </div>
          <ProgressBar value={actual} max={250000} color={actual >= target ? theme.green : theme.gold} />
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Key Performance Indicators</div>
      {[
        ["Yield (Annualized)",   "9.5%",         theme.gold],
        ["Collection Efficiency","97.9%",         theme.green],
        ["Cost of Acquisition",  "₹320/student", theme.accent],
        ["Net Interest Margin",  "7.2%",          theme.gold],
        ["RoA (Projected)",      "3.4%",          theme.green],
      ].map(([l, v, c]) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 14 }}>
          <span style={{ color: theme.muted }}>{l}</span>
          <span style={{ color: c, fontWeight: 700 }}>{v}</span>
        </div>
      ))}
    </Card>
  </div>
);

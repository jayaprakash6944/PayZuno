import { theme } from '../../styles/theme';
import { Card, Badge, StatCard, Table, ProgressBar, Btn } from '../../components/UI';
import { collegePartners, nbfcPartners } from '../../data/mockData';

// ─── Overview ─────────────────────────────────────────────────────────────────
export const AdminOverview = () => (
  <div>
    <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
      <StatCard label="Total Students"   value="312"     sub="3 colleges, Telangana"  color={theme.purple} icon="🎓" />
      <StatCard label="Loans Originated" value="₹1.06 Cr" sub="248 active loans"     color={theme.accent} icon="💰" />
      <StatCard label="Platform Revenue" value="₹4.62L"  sub="Current semester"      color={theme.green}  icon="💵" />
      <StatCard label="Platform NPA"     value="0.5%"    sub="Well under 3% target"  color={theme.gold}   icon="🛡️" />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Platform Conversion Funnel</div>
        {[
          { stage: "Applications Received", count: 320, pct: 100, color: theme.purple },
          { stage: "College Verified",       count: 298, pct: 93,  color: theme.accent },
          { stage: "Risk Score Passed",      count: 265, pct: 83,  color: theme.green  },
          { stage: "NBFC Sanctioned",        count: 248, pct: 77,  color: theme.gold   },
          { stage: "EMI Active",             count: 236, pct: 74,  color: theme.green  },
        ].map(f => (
          <div key={f.stage} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>{f.stage}</span>
              <span style={{ color: f.color }}>{f.count} ({f.pct}%)</span>
            </div>
            <ProgressBar value={f.pct} max={100} color={f.color} />
          </div>
        ))}
      </Card>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Revenue Breakdown</div>
        {[
          { label: "Processing Fees",      value: "₹2.34L", color: theme.purple },
          { label: "NBFC Origination Fee", value: "₹1.49L", color: theme.accent },
          { label: "College Commission",   value: "₹0.79L", color: theme.green  },
        ].map(r => (
          <div key={r.label} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: theme.muted, marginBottom: 4 }}>{r.label}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: r.color, fontFamily: theme.fontDisplay }}>{r.value}</div>
          </div>
        ))}
        <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 14 }}>
          <div style={{ fontSize: 12, color: theme.muted }}>Total</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: theme.text, fontFamily: theme.fontDisplay }}>₹4.62L</div>
        </div>
      </Card>
    </div>
    <Card style={{ marginTop: 20 }}>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Platform Health Scorecard</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
        {[
          ["Avg. Risk Score",      "74/100",   theme.green],
          ["EMI Collection Rate",  "97.9%",    theme.green],
          ["Student Satisfaction", "4.4/5",    theme.accent],
          ["College Partners",     "3 Active", theme.purple],
          ["NBFC Partners",        "2 Active", theme.gold],
          ["Avg. Processing Time", "38 hrs",   theme.accent],
        ].map(([l, v, c]) => (
          <div key={l} style={{ background: theme.surfaceHigh, borderRadius: 12, padding: 16, textAlign: "center" }}>
            <div style={{ fontSize: 11, color: theme.muted, marginBottom: 6 }}>{l}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: c }}>{v}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ─── Colleges ─────────────────────────────────────────────────────────────────
export const AdminColleges = () => (
  <div>
    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
      <Btn size="sm">+ Onboard New College</Btn>
    </div>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>College Partners</div>
      <Table
        headers={["College", "Location", "Students", "Active Loans", "Collection Rate", "Commission", "Status"]}
        rows={collegePartners.map(c => [
          c.name, c.location,
          c.students, c.loans,
          <Badge color={parseFloat(c.rate) >= 90 ? theme.green : theme.gold}>{c.rate}</Badge>,
          c.commission,
          <Badge color={theme.green}>Active</Badge>,
        ])}
      />
    </Card>
  </div>
);

// ─── NBFC Partners ────────────────────────────────────────────────────────────
export const AdminNbfcs = () => (
  <Card>
    <div style={{ fontWeight: 700, marginBottom: 16 }}>NBFC Partners</div>
    <Table
      headers={["NBFC Name", "Capital Deployed", "Interest Rate", "Revenue Share", "DPD Rate", "Status"]}
      rows={nbfcPartners.map(n => [
        n.name, n.deployed, n.rate, n.share,
        <Badge color={parseFloat(n.dpd) < 3 ? theme.green : theme.gold}>{n.dpd}</Badge>,
        <Badge color={theme.green}>Active</Badge>,
      ])}
    />
  </Card>
);

// ─── Risk Engine ──────────────────────────────────────────────────────────────
export const AdminRiskEngine = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>Scoring Model v2.1</div>
      <div style={{ color: theme.muted, fontSize: 13, marginBottom: 20 }}>AI-driven scoring — updated every semester based on cohort data</div>
      {[
        { param: "10th / 12th Academic Score",    weight: "25%", color: theme.accent  },
        { param: "EAMCET Rank (Category-adj.)",   weight: "20%", color: theme.green   },
        { param: "Family Income",                 weight: "15%", color: theme.gold    },
        { param: "College Verification",          weight: "15%", color: theme.purple  },
        { param: "Semester CGPA (Sem 2+)",        weight: "15%", color: theme.accent  },
        { param: "EMI Repayment History",         weight: "10%", color: theme.green   },
      ].map(p => (
        <div key={p.param} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 13 }}>{p.param}</span>
          <Badge color={p.color}>{p.weight}</Badge>
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Eligibility Rules Engine</div>
      {[
        { rule: "10th ≥ 70%",                   sem: "Sem 1" },
        { rule: "12th ≥ 70%",                   sem: "Sem 1" },
        { rule: "EAMCET within category cutoff", sem: "Sem 1" },
        { rule: "CGPA ≥ 6.0",                   sem: "Sem 2+" },
        { rule: "Active backlogs ≤ 2",           sem: "Sem 2+" },
        { rule: "No EMI default prev. semester", sem: "Sem 2+" },
      ].map(r => (
        <div key={r.rule} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 13 }}>
          <div>
            <div>{r.rule}</div>
            <div style={{ fontSize: 11, color: theme.muted }}>{r.sem}</div>
          </div>
          <Badge color={theme.green}>Active</Badge>
        </div>
      ))}
    </Card>
  </div>
);

// ─── Revenue ──────────────────────────────────────────────────────────────────
export const AdminRevenue = () => (
  <div>
    <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
      <StatCard label="Semester Revenue" value="₹4.62L" sub="312 students"       color={theme.purple} />
      <StatCard label="Annual Run Rate"  value="₹18.5L" sub="2 sems per year"    color={theme.green}  />
      <StatCard label="Rev / Student"    value="₹1,480" sub="Per semester"       color={theme.accent} />
      <StatCard label="Contribution Margin" value="62%" sub="Rev minus Ops Cost" color={theme.gold}   />
    </div>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Unit Economics — Pilot vs Scale</div>
      <Table
        headers={["Metric", "Per Student", "Pilot (312 students)", "Scale (5,000 students)"]}
        rows={[
          ["Processing Fee",        "₹750",   "₹2.34L",   "₹37.5L"],
          ["Origination Fee (NBFC)","₹475",   "₹1.49L",   "₹23.75L"],
          ["College Commission",    "₹252",   "₹0.79L",   "₹12.6L"],
          ["Total Revenue",         "₹1,477", "₹4.62L",   "₹73.85L"],
          ["Operations Cost",       "₹560",   "₹1.75L",   "₹28L"],
          ["Contribution Margin",   "₹917",   "₹2.87L",   "₹45.85L"],
        ]}
      />
    </Card>
  </div>
);

// ─── Expansion ────────────────────────────────────────────────────────────────
export const AdminExpansion = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Expansion Roadmap</div>
      {[
        { phase: "Phase 1 — Telangana Pilot",  status: "🟢 In Progress",     detail: "3 colleges · 312 students",          color: theme.green  },
        { phase: "Phase 2 — State Scale",      status: "🔵 Q3 2025",         detail: "10 colleges · 2,000 students",        color: theme.accent },
        { phase: "Phase 3 — Multi-State",      status: "🟡 2026",            detail: "AP, Telangana, Karnataka · 50 colleges", color: theme.gold },
        { phase: "Phase 4 — Co-Lending",       status: "⚪ 2026-27",         detail: "Risk-sharing with NBFCs, higher margins", color: theme.purple },
      ].map(p => (
        <div key={p.phase} style={{ background: theme.surfaceHigh, borderRadius: 12, padding: 16, marginBottom: 10, borderLeft: `3px solid ${p.color}` }}>
          <div style={{ fontWeight: 600 }}>{p.phase}</div>
          <div style={{ fontSize: 12, color: p.color, marginBottom: 4 }}>{p.status}</div>
          <div style={{ fontSize: 12, color: theme.muted }}>{p.detail}</div>
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Market Opportunity</div>
      {[
        ["Tier-3 Eng. Colleges (India)",    "~3,500"],
        ["Avg. Students / College",          "~600"],
        ["Target Addressable (40%)",         "~8.4 Lakh"],
        ["Avg. Revenue / Student / Year",    "₹3,000"],
        ["Total Addressable Market (TAM)",   "₹2,520 Cr"],
      ].map(([l, v]) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 14 }}>
          <span style={{ color: theme.muted }}>{l}</span>
          <span style={{ fontWeight: 700, color: theme.purple }}>{v}</span>
        </div>
      ))}
    </Card>
  </div>
);

// ─── Settings ─────────────────────────────────────────────────────────────────
export const AdminSettings = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Platform Configuration</div>
      {[
        ["Max Loan Coverage",    "80% of semester fee"],
        ["Processing Fee",       "₹750 / student"],
        ["EMI Tenure",           "5 months"],
        ["Min 10th Score",       "70%"],
        ["Min 12th Score",       "70%"],
        ["Max Backlogs Allowed", "2"],
      ].map(([l, v]) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${theme.border}` }}>
          <span style={{ fontSize: 14, color: theme.muted }}>{l}</span>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>{v}</span>
            <Btn size="sm" variant="ghost">Edit</Btn>
          </div>
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Alert Configuration</div>
      {[
        ["EMI Due Reminder (3 days)",    true],
        ["EMI Overdue Alert",            true],
        ["New Application Received",     true],
        ["Default Risk Flag",            true],
        ["Weekly Digest",               false],
        ["Monthly Analytics Report",    true],
      ].map(([label, enabled]) => (
        <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 14 }}>
          <span>{label}</span>
          <div style={{ width: 38, height: 22, borderRadius: 11, background: enabled ? theme.purple : theme.border, display: "flex", alignItems: "center", padding: 3, cursor: "pointer" }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", transform: enabled ? "translateX(16px)" : "translateX(0)", transition: "transform 0.2s" }} />
          </div>
        </div>
      ))}
    </Card>
  </div>
);

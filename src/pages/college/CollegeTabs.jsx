import { theme } from '../../styles/theme';
import { Card, Badge, StatCard, Table, ProgressBar, Btn } from '../../components/UI';
import { collegeStudents, certificateCustody } from '../../data/mockData';

// ─── Overview ─────────────────────────────────────────────────────────────────
export const CollegeOverview = () => (
  <div>
    <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
      <StatCard label="Enrolled Students"   value="312"  sub="PayZuno registered"    color={theme.green}  icon="👥" />
      <StatCard label="Active Loans"        value="248"  sub="Across all semesters"  color={theme.accent} icon="💰" />
      <StatCard label="Fee Collection Rate" value="94%"  sub="+6% vs last semester"  color={theme.green}  icon="📈" />
      <StatCard label="Pending Approvals"   value="18"   sub="Awaiting verification"  color={theme.gold}   icon="⏳" />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Recent Activity</div>
        {[
          { msg: "New loan application from Sneha Patel (MECH019)", t: "2h ago",  type: "info" },
          { msg: "EMI overdue: Arjun Nair (ECE034) — 2nd month default",      t: "4h ago",  type: "warn" },
          { msg: "Semester 3 fee collected: 187/200 students",                t: "1d ago",  type: "ok"   },
          { msg: "Certificate release approved: Rohan Mehta (Passed out)",    t: "2d ago",  type: "ok"   },
        ].map((a, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: `1px solid ${theme.border}` }}>
            <span style={{ fontSize: 18 }}>{a.type === "warn" ? "⚠️" : a.type === "ok" ? "✅" : "ℹ️"}</span>
            <div>
              <div style={{ fontSize: 13 }}>{a.msg}</div>
              <div style={{ fontSize: 11, color: theme.muted }}>{a.t}</div>
            </div>
          </div>
        ))}
      </Card>
      <Card>
        <div style={{ fontWeight: 700, marginBottom: 16 }}>By Department</div>
        {[["CSE", 142, theme.accent], ["ECE", 78, theme.green], ["Mech", 56, theme.gold], ["Civil", 32, theme.purple]].map(([d, n, c]) => (
          <div key={d} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>{d}</span><span style={{ color: c }}>{n}</span>
            </div>
            <ProgressBar value={n} max={142} color={c} />
          </div>
        ))}
      </Card>
    </div>
  </div>
);

// ─── Students ─────────────────────────────────────────────────────────────────
export const CollegeStudents = () => (
  <Card>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div style={{ fontWeight: 700 }}>All Students</div>
      <Btn variant="ghost" size="sm">Export CSV</Btn>
    </div>
    <Table
      headers={["Name", "ID", "Semester", "CGPA", "Backlogs", "EMI Status", "Loan"]}
      rows={collegeStudents.map(s => [
        s.name, s.id, s.sem,
        <span style={{ color: s.cgpa >= 7 ? theme.green : s.cgpa >= 6 ? theme.gold : theme.red }}>{s.cgpa}</span>,
        <span style={{ color: s.backlogs === 0 ? theme.green : s.backlogs <= 2 ? theme.gold : theme.red }}>{s.backlogs}</span>,
        <Badge color={s.emi === "Current" ? theme.green : s.emi === "Overdue" ? theme.red : theme.muted}>{s.emi}</Badge>,
        <Badge color={s.loan === "Active" ? theme.accent : s.loan === "Blocked" ? theme.red : theme.gold}>{s.loan}</Badge>,
      ])}
    />
  </Card>
);

// ─── Applications ─────────────────────────────────────────────────────────────
export const CollegeApplications = () => (
  <div>
    {[
      { name: "Sneha Patel", id: "MECH019", sem: "Sem 1", amount: "₹42,000", docs: "Complete"   },
      { name: "Mohan Das",   id: "ECE056",  sem: "Sem 2", amount: "₹45,000", docs: "Incomplete" },
    ].map((a, i) => (
      <Card key={i} style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{a.name} — {a.id}</div>
            <div style={{ fontSize: 13, color: theme.muted, marginTop: 4 }}>
              {a.sem} &nbsp;·&nbsp; Amount: {a.amount} &nbsp;·&nbsp;
              Docs: <Badge color={a.docs === "Complete" ? theme.green : theme.red}>{a.docs}</Badge>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn variant="green" size="sm" disabled={a.docs !== "Complete"}>Verify ✓</Btn>
            <Btn variant="danger" size="sm">Reject</Btn>
          </div>
        </div>
      </Card>
    ))}
  </div>
);

// ─── Fee Collection ───────────────────────────────────────────────────────────
export const CollegeCollections = () => (
  <div>
    <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
      <StatCard label="Sem 3 Collected"  value="₹87.4L" sub="187/200 students" color={theme.green}  />
      <StatCard label="Outstanding"      value="₹6.2L"  sub="13 students"      color={theme.red}    />
      <StatCard label="Via PayZuno"      value="₹65.8L" sub="75% of total"     color={theme.accent} />
    </div>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Collection by Semester</div>
      <Table
        headers={["Semester", "Students", "Total Fees", "Collected", "Via PayZuno", "Rate"]}
        rows={[
          ["Sem 1", "200", "₹1.0 Cr",  "₹98.5L", "₹72L",   <Badge color={theme.green}>98.5%</Badge>],
          ["Sem 2", "195", "₹97.5L",   "₹94.2L", "₹68L",   <Badge color={theme.green}>96.6%</Badge>],
          ["Sem 3", "200", "₹1.0 Cr",  "₹87.4L", "₹65.8L", <Badge color={theme.gold}>87.4%</Badge>],
        ]}
      />
    </Card>
  </div>
);

// ─── Certificate Custody ──────────────────────────────────────────────────────
export const CollegeCertificates = () => (
  <Card>
    <div style={{ fontWeight: 700, marginBottom: 4 }}>Certificate Custody Register</div>
    <div style={{ color: theme.muted, fontSize: 13, marginBottom: 20 }}>
      Certificates held under shared custody (College + PayZuno). Released only upon full loan clearance.
    </div>
    <Table
      headers={["Student", "Documents", "Received", "Custody Status", "Action"]}
      rows={certificateCustody.map(c => [
        c.name, c.certs, c.date,
        <Badge color={c.status === "Shared Custody" ? theme.accent : c.status === "Locked (Default)" ? theme.red : theme.green}>
          {c.status}
        </Badge>,
        <Btn size="sm" variant="ghost">View</Btn>,
      ])}
    />
  </Card>
);

// ─── Reports ─────────────────────────────────────────────────────────────────
export const CollegeReports = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Repayment Health</div>
      {[
        ["On-time EMIs",      "87%", theme.green],
        ["1 EMI Delayed",     "8%",  theme.gold],
        ["2+ EMIs Delayed",   "3%",  theme.gold],
        ["Defaults",          "2%",  theme.red],
      ].map(([l, v, c]) => (
        <div key={l} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 13, minWidth: 140 }}>{l}</span>
          <ProgressBar value={parseFloat(v)} max={100} color={c} />
          <span style={{ color: c, fontWeight: 700, minWidth: 36 }}>{v}</span>
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Key Metrics</div>
      {[
        ["Students Financed",           "248"],
        ["Avg. Loan/Student",           "₹44,200"],
        ["Avg. CGPA of Borrowers",      "7.3"],
        ["Drop-out Rate (With PZ)",     "1.2%"],
        ["Drop-out Rate (Without PZ)",  "8.4%"],
        ["PayZuno Commission Earned",   "₹1.12L"],
      ].map(([l, v]) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 14 }}>
          <span style={{ color: theme.muted }}>{l}</span>
          <span style={{ fontWeight: 600 }}>{v}</span>
        </div>
      ))}
    </Card>
  </div>
);

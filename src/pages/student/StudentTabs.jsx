import { theme } from '../../styles/theme';
import { Card, Badge, Table, ProgressBar } from '../../components/UI';
import { studentLoans, emiSchedule, studentDocuments } from '../../data/mockData';

// ─── My Loans ─────────────────────────────────────────────────────────────────
export const StudentLoans = () => (
  <Card>
    <div style={{ fontWeight: 700, marginBottom: 16 }}>Loan History</div>
    <Table
      headers={["Semester", "Loan Amount", "EMI/Month", "Progress", "Status"]}
      rows={studentLoans.map(l => [
        l.sem, l.amount, l.emi,
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 140 }}>
          <ProgressBar value={l.paid} max={l.total} color={l.status === "Closed" ? theme.green : theme.accent} />
          <span style={{ fontSize: 11, color: theme.muted, whiteSpace: "nowrap" }}>{l.paid}/{l.total}</span>
        </div>,
        <Badge color={l.status === "Closed" ? theme.green : l.status === "Active" ? theme.accent : theme.muted}>
          {l.status}
        </Badge>,
      ])}
    />
  </Card>
);

// ─── EMI Schedule ─────────────────────────────────────────────────────────────
export const StudentEMI = () => (
  <div>
    <Card style={{ marginBottom: 20, display: "flex", gap: 32 }}>
      {[["Total EMIs", "5"], ["Paid", "3"], ["Due", "1"], ["Upcoming", "1"]].map(([l, v]) => (
        <div key={l}>
          <div style={{ fontSize: 11, color: theme.muted }}>{l}</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{v}</div>
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>EMI Schedule — Semester 2</div>
      <Table
        headers={["Month", "Amount", "Due Date", "Status"]}
        rows={emiSchedule.map(e => [
          e.month, e.amount, e.date,
          <Badge color={e.status === "Paid" ? theme.green : e.status === "Due" ? theme.red : theme.muted}>
            {e.status}
          </Badge>,
        ])}
      />
    </Card>
  </div>
);

// ─── Documents ────────────────────────────────────────────────────────────────
export const StudentDocuments = () => (
  <Card>
    <div style={{ fontWeight: 700, marginBottom: 4 }}>My Documents</div>
    <div style={{ color: theme.muted, fontSize: 13, marginBottom: 20 }}>
      Original certificates are in shared custody under the PayZuno certificate-backed risk framework.
    </div>
    {studentDocuments.map(d => (
      <div key={d.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${theme.border}` }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 24 }}>📄</span>
          <div>
            <div style={{ fontWeight: 500 }}>{d.name}</div>
            <div style={{ fontSize: 12, color: theme.muted }}>Held by: {d.held}</div>
          </div>
        </div>
        <Badge color={d.status === "Verified" ? theme.green : theme.gold}>{d.status}</Badge>
      </div>
    ))}
  </Card>
);

// ─── Profile ──────────────────────────────────────────────────────────────────
export const StudentProfile = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Personal Information</div>
      {[
        ["Full Name",   "Ravi Kumar"],
        ["Date of Birth", "12 March 2003"],
        ["Mobile",      "+91 98765 43210"],
        ["Email",       "ravi.kumar@mlrit.ac.in"],
        ["Address",     "Hyderabad, Telangana"],
        ["Aadhaar",     "XXXX XXXX 4321 (Verified)"],
      ].map(([l, v]) => (
        <div key={l} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: theme.muted }}>{l}</div>
          <div style={{ fontWeight: 500 }}>{v}</div>
        </div>
      ))}
    </Card>
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 16 }}>Academic Details</div>
      {[
        ["College",       "MLRIT, Hyderabad"],
        ["Course",        "B.Tech CSE"],
        ["Year / Sem",    "2nd Year (Sem 3)"],
        ["Roll No.",      "MLRIT2022CSE045"],
        ["10th Score",    "82%"],
        ["12th Score",    "76%"],
        ["EAMCET Rank",   "12,450 (OBC Category)"],
        ["Family Income", "₹3.5 LPA"],
      ].map(([l, v]) => (
        <div key={l} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: theme.muted }}>{l}</div>
          <div style={{ fontWeight: 500 }}>{v}</div>
        </div>
      ))}
    </Card>
  </div>
);

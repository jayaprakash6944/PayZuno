import { useState } from 'react';
import { theme } from '../../styles/theme';
import { Card, Input, Btn } from '../../components/UI';

export const StudentApply = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) return (
    <Card style={{ maxWidth: 560, textAlign: "center", padding: 48 }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
      <div style={{ fontFamily: theme.fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Application Submitted!</div>
      <div style={{ color: theme.muted, marginBottom: 24 }}>Your Semester 3 loan application has been sent to MLRIT for verification. You'll receive an update within 48 hours.</div>
      <div style={{ background: theme.surfaceHigh, borderRadius: 12, padding: 16, marginBottom: 24, fontSize: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ color: theme.muted }}>Application ID</span><span style={{ fontWeight: 700 }}>PZ-2025-0342</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ color: theme.muted }}>Amount</span><span>₹45,000</span></div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: theme.muted }}>Expected Disbursement</span><span style={{ color: theme.green }}>Within 5 business days</span></div>
      </div>
      <Btn onClick={() => setSubmitted(false)}>Apply for Another</Btn>
    </Card>
  );

  return (
    <Card glow style={{ maxWidth: 600 }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Apply for Semester 3 Loan</div>
      <div style={{ color: theme.muted, fontSize: 13, marginBottom: 24 }}>Fill out the form below. Approval is typically within 48 hours.</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Input label="Full Name"         value="Ravi Kumar"        onChange={() => {}} />
        <Input label="Student ID"        value="MLRIT2022CSE045"   onChange={() => {}} />
        <Input label="Semester"          value="Semester 3"        onChange={() => {}} />
        <Input label="Current CGPA"      value="7.8"               onChange={() => {}} />
      </div>
      <Input label="College Name"        value="MLRIT, Hyderabad"  onChange={() => {}} />
      <Input label="Requested Amount"    value="₹45,000"           onChange={() => {}} placeholder="Max ₹48,000 (80% of sem fee)" />
      <Input label="Parent Annual Income" value="₹3,50,000"        onChange={() => {}} />
      <Input label="Purpose"             value="Tuition & Lab Fees" onChange={() => {}} />

      {/* Summary */}
      <div style={{ background: theme.surfaceHigh, borderRadius: 12, padding: 16, marginBottom: 20, marginTop: 4 }}>
        <div style={{ fontWeight: 700, marginBottom: 10 }}>Loan Summary</div>
        {[
          ["Requested Amount",   "₹45,000"],
          ["EMI Tenure",         "5 Months"],
          ["Monthly EMI",        "₹9,000", theme.accent],
          ["Processing Fee",     "₹750"],
          ["Total Repayment",    "₹45,750"],
        ].map(([l, v, c]) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
            <span style={{ color: theme.muted }}>{l}</span>
            <span style={{ color: c || theme.text, fontWeight: c ? 700 : 400 }}>{v}</span>
          </div>
        ))}
      </div>

      <Btn onClick={() => setSubmitted(true)} style={{ width: "100%", padding: "13px", fontSize: 15 }}>
        Submit Application →
      </Btn>
    </Card>
  );
};

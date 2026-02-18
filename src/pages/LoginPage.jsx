import { useState } from 'react';
import { USERS } from '../data/mockData';
import { ROLE_COLORS, theme } from '../styles/theme';
import { Card, Input, Btn } from '../components/UI';

const ROLE_LABELS = {
  student: { icon: "🎓", label: "Student Portal"     },
  college: { icon: "🏛️", label: "College Admin"      },
  nbfc:    { icon: "🏦", label: "NBFC Manager"       },
  admin:   { icon: "⚡", label: "PayZuno Admin"      },
};

const DEMO_CREDS = {
  student: { email: "student@payzuno.com", password: "student123" },
  college: { email: "college@payzuno.com", password: "college123" },
  nbfc:    { email: "nbfc@payzuno.com",    password: "nbfc123"    },
  admin:   { email: "admin@payzuno.com",   password: "admin123"   },
};

export const LoginPage = ({ role, onSuccess, onBack }) => {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");

  const acc   = ROLE_COLORS[role];
  const meta  = ROLE_LABELS[role];
  const creds = DEMO_CREDS[role];

  const handleLogin = () => {
    const user = USERS[email];
    if (user && user.password === password && user.role === role) {
      setError("");
      onSuccess(user);
    } else {
      setError("Invalid credentials. Use the demo credentials shown above.");
    }
  };

  const handleKeyDown = (e) => { if (e.key === "Enter") handleLogin(); };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
      background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${acc}08, transparent)`,
    }}>
      <div style={{ width: "100%", maxWidth: 420 }} className="fadeUp">
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontFamily: theme.fontDisplay, fontSize: 36, fontWeight: 900 }}>
            <span style={{ color: theme.accent }}>Pay</span><span style={{ color: theme.text }}>Zuno</span>
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: acc, marginTop: 6 }}>
            {meta.icon} {meta.label}
          </div>
        </div>

        <Card glow accentColor={acc}>
          {/* Demo hint */}
          <div style={{
            background: acc + "12", borderRadius: 10, padding: "12px 14px", marginBottom: 20,
            border: `1px solid ${acc}30`, fontSize: 13,
          }}>
            <div style={{ fontWeight: 700, color: acc, marginBottom: 4 }}>🔑 Demo Credentials</div>
            <div style={{ color: theme.muted }}><b style={{ color: theme.text }}>Email:</b> {creds.email}</div>
            <div style={{ color: theme.muted }}><b style={{ color: theme.text }}>Password:</b> {creds.password}</div>
          </div>

          <Input label="Email Address" type="email"    value={email}    onChange={setEmail}    placeholder={creds.email}    icon="📧" />
          <Input label="Password"      type="password" value={password} onChange={setPassword} placeholder="Enter password"  icon="🔒" />

          {error && (
            <div style={{ color: theme.red, fontSize: 13, marginBottom: 14, padding: "8px 12px", background: theme.red + "12", borderRadius: 8 }}>
              {error}
            </div>
          )}

          <Btn onClick={handleLogin} style={{ width: "100%", background: acc, fontSize: 15, padding: "12px" }}>
            Sign In →
          </Btn>

          <div style={{ textAlign: "center", marginTop: 16 }}>
            <span onClick={onBack} style={{ color: theme.muted, fontSize: 13, cursor: "pointer" }}>
              ← Back to portal selection
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
};

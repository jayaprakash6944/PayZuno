# PayZuno — Education Finance Platform

A capital-light fintech platform for semester-wise education financing.

## 🚀 Quick Start

```bash
cd payzuno
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Demo Credentials

| Role          | Email                    | Password     |
|---------------|--------------------------|--------------|
| 🎓 Student    | student@payzuno.com      | student123   |
| 🏛️ College   | college@payzuno.com      | college123   |
| 🏦 NBFC       | nbfc@payzuno.com         | nbfc123      |
| ⚡ Admin      | admin@payzuno.com        | admin123     |

---

## 📁 File Structure

```
payzuno/
├── public/
│   └── index.html
├── src/
│   ├── index.js                    # App entry point
│   ├── App.jsx                     # Root router (screen state)
│   │
│   ├── styles/
│   │   ├── global.css              # Global resets & animations
│   │   └── theme.js                # Design tokens & color palette
│   │
│   ├── data/
│   │   └── mockData.js             # All mock data for all portals
│   │
│   ├── components/
│   │   ├── UI.jsx                  # Btn, Card, Badge, StatCard, Input, Table, ProgressBar, AlertBanner
│   │   ├── SideNav.jsx             # Sidebar navigation component
│   │   └── DashboardShell.jsx      # Shared dashboard layout wrapper
│   │
│   └── pages/
│       ├── LandingPage.jsx         # Hero + role selector
│       ├── LoginPage.jsx           # Login form (role-aware)
│       │
│       ├── student/
│       │   ├── StudentDashboard.jsx    # Main entry, nav wiring
│       │   ├── StudentOverview.jsx     # Stats, alerts, loan progress
│       │   ├── StudentApply.jsx        # Loan application form
│       │   └── StudentTabs.jsx         # Loans, EMI, Documents, Profile
│       │
│       ├── college/
│       │   ├── CollegeDashboard.jsx    # Main entry, nav wiring
│       │   └── CollegeTabs.jsx         # Overview, Students, Apps, Collections, Certs, Reports
│       │
│       ├── nbfc/
│       │   ├── NbfcDashboard.jsx       # Main entry, nav wiring
│       │   └── NbfcTabs.jsx            # Overview, Pipeline, Portfolio, Risk, Settlements, Analytics
│       │
│       └── admin/
│           ├── AdminDashboard.jsx      # Main entry, nav wiring
│           └── AdminTabs.jsx           # Overview, Colleges, NBFCs, Risk Engine, Revenue, Expansion, Settings
│
├── package.json
└── README.md
```

---

## 🎨 Design System

- **Font**: Playfair Display (headers) + DM Sans (body)
- **Theme**: Dark (`#0A0D14` background)
- **Role Colors**: Blue (Student) · Green (College) · Gold (NBFC) · Purple (Admin)
- All tokens in `src/styles/theme.js`

## 🏗️ Architecture

```
App.jsx (screen state machine)
  ├── LandingPage       — role selection
  ├── LoginPage         — credential validation
  └── *Dashboard        — role-specific portal
        └── DashboardShell (SideNav + content area)
              └── *Tabs (page-level components)
```

## 📦 Dependencies

- `react` + `react-dom` — UI framework
- `react-router-dom` — routing (available for future deep-linking)
- `recharts` — chart library (ready to integrate)
- `lucide-react` — icons (ready to integrate)

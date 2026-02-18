import { useState } from 'react';
import { theme } from '../../styles/theme';
import { DashboardShell } from '../../components/DashboardShell';
import { StudentOverview } from './StudentOverview';
import { StudentApply } from './StudentApply';
import { StudentLoans, StudentEMI, StudentDocuments, StudentProfile } from './StudentTabs';

const NAV = [
  { id: "overview",   icon: "🏠", label: "Overview"     },
  { id: "apply",      icon: "📝", label: "Apply for Loan" },
  { id: "loans",      icon: "💰", label: "My Loans"      },
  { id: "emi",        icon: "📅", label: "EMI Schedule"  },
  { id: "documents",  icon: "📄", label: "Documents"     },
  { id: "profile",    icon: "👤", label: "My Profile"    },
];

export const StudentDashboard = ({ user, onLogout }) => {
  const [page, setPage] = useState("overview");

  const pages = {
    overview:  <StudentOverview />,
    apply:     <StudentApply />,
    loans:     <StudentLoans />,
    emi:       <StudentEMI />,
    documents: <StudentDocuments />,
    profile:   <StudentProfile />,
  };

  return (
    <DashboardShell
      nav={NAV} page={page} onSelect={setPage}
      accentColor={theme.accent} user={user} onLogout={onLogout}
      subtitle="B.Tech CSE, Sem 3 · MLRIT, Hyderabad"
    >
      {pages[page]}
    </DashboardShell>
  );
};

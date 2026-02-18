import { useState } from 'react';
import { theme } from '../../styles/theme';
import { DashboardShell } from '../../components/DashboardShell';
import {
  AdminOverview, AdminColleges, AdminNbfcs,
  AdminRiskEngine, AdminRevenue, AdminExpansion, AdminSettings,
} from './AdminTabs';

const NAV = [
  { id: "overview",   icon: "🏠", label: "Overview"       },
  { id: "colleges",   icon: "🏛️", label: "Colleges"       },
  { id: "nbfcs",      icon: "🏦", label: "NBFC Partners"  },
  { id: "risk",       icon: "🧠", label: "Risk Engine"    },
  { id: "revenue",    icon: "💵", label: "Revenue"        },
  { id: "expansion",  icon: "🗺️", label: "Expansion"      },
  { id: "settings",   icon: "⚙️", label: "Settings"       },
];

export const AdminDashboard = ({ user, onLogout }) => {
  const [page, setPage] = useState("overview");

  const pages = {
    overview:  <AdminOverview />,
    colleges:  <AdminColleges />,
    nbfcs:     <AdminNbfcs />,
    risk:      <AdminRiskEngine />,
    revenue:   <AdminRevenue />,
    expansion: <AdminExpansion />,
    settings:  <AdminSettings />,
  };

  return (
    <DashboardShell
      nav={NAV} page={page} onSelect={setPage}
      accentColor={theme.purple} user={user} onLogout={onLogout}
      subtitle="PayZuno Platform — Telangana Pilot · Full Oversight"
    >
      {pages[page]}
    </DashboardShell>
  );
};

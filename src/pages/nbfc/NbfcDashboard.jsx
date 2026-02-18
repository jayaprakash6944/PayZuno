import { useState } from 'react';
import { theme } from '../../styles/theme';
import { DashboardShell } from '../../components/DashboardShell';
import {
  NbfcOverview, NbfcPipeline, NbfcPortfolio,
  NbfcRisk, NbfcSettlements, NbfcAnalytics,
} from './NbfcTabs';

const NAV = [
  { id: "overview",    icon: "🏠", label: "Overview"    },
  { id: "pipeline",    icon: "📥", label: "Loan Pipeline" },
  { id: "portfolio",   icon: "💼", label: "Portfolio"   },
  { id: "risk",        icon: "🛡️", label: "Risk Monitor" },
  { id: "settlements", icon: "💸", label: "Settlements" },
  { id: "analytics",  icon: "📈", label: "Analytics"   },
];

export const NbfcDashboard = ({ user, onLogout }) => {
  const [page, setPage] = useState("overview");

  const pages = {
    overview:    <NbfcOverview />,
    pipeline:    <NbfcPipeline />,
    portfolio:   <NbfcPortfolio />,
    risk:        <NbfcRisk />,
    settlements: <NbfcSettlements />,
    analytics:   <NbfcAnalytics />,
  };

  return (
    <DashboardShell
      nav={NAV} page={page} onSelect={setPage}
      accentColor={theme.gold} user={user} onLogout={onLogout}
      subtitle="Muthoot Finance NBFC — PayZuno Partner"
    >
      {pages[page]}
    </DashboardShell>
  );
};

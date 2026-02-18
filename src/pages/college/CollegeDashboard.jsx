import { useState } from 'react';
import { theme } from '../../styles/theme';
import { DashboardShell } from '../../components/DashboardShell';
import {
  CollegeOverview, CollegeStudents, CollegeApplications,
  CollegeCollections, CollegeCertificates, CollegeReports,
} from './CollegeTabs';

const NAV = [
  { id: "overview",      icon: "🏠", label: "Overview"          },
  { id: "students",      icon: "👥", label: "Students"          },
  { id: "applications",  icon: "📋", label: "Applications"      },
  { id: "collections",   icon: "💳", label: "Fee Collection"    },
  { id: "certificates",  icon: "🗂️", label: "Certificate Custody" },
  { id: "reports",       icon: "📊", label: "Reports"           },
];

export const CollegeDashboard = ({ user, onLogout }) => {
  const [page, setPage] = useState("overview");

  const pages = {
    overview:     <CollegeOverview />,
    students:     <CollegeStudents />,
    applications: <CollegeApplications />,
    collections:  <CollegeCollections />,
    certificates: <CollegeCertificates />,
    reports:      <CollegeReports />,
  };

  return (
    <DashboardShell
      nav={NAV} page={page} onSelect={setPage}
      accentColor={theme.green} user={user} onLogout={onLogout}
      subtitle="MLRIT, Hyderabad — Telangana Pilot Program"
    >
      {pages[page]}
    </DashboardShell>
  );
};

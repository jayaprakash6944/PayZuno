import { useState } from 'react';
import '../src/styles/global.css';
import { LandingPage }     from './pages/LandingPage';
import { LoginPage }       from './pages/LoginPage';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { CollegeDashboard } from './pages/college/CollegeDashboard';
import { NbfcDashboard }    from './pages/nbfc/NbfcDashboard';
import { AdminDashboard }   from './pages/admin/AdminDashboard';

export default function App() {
  const [screen,      setScreen]      = useState("landing");
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentUser,  setCurrentUser]  = useState(null);

  const handleRoleSelect   = (role) => { setSelectedRole(role); setScreen("login"); };
  const handleLoginSuccess = (user) => { setCurrentUser(user);  setScreen("dashboard"); };
  const handleLogout       = ()     => { setCurrentUser(null);  setSelectedRole(null); setScreen("landing"); };

  if (screen === "landing")   return <LandingPage onLogin={handleRoleSelect} />;
  if (screen === "login")     return <LoginPage role={selectedRole} onSuccess={handleLoginSuccess} onBack={() => setScreen("landing")} />;

  if (screen === "dashboard") {
    if (currentUser?.role === "student") return <StudentDashboard user={currentUser} onLogout={handleLogout} />;
    if (currentUser?.role === "college") return <CollegeDashboard user={currentUser} onLogout={handleLogout} />;
    if (currentUser?.role === "nbfc")    return <NbfcDashboard    user={currentUser} onLogout={handleLogout} />;
    if (currentUser?.role === "admin")   return <AdminDashboard   user={currentUser} onLogout={handleLogout} />;
  }

  return null;
}

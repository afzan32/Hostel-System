import React from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import { LoginPage } from './components/LoginPage';
import { StudentDashboard } from './components/student/StudentDashboard';
import { SecurityDashboard } from './components/security/SecurityDashboard';
import { WardenDashboard } from './components/warden/WardenDashboard';
import { Toaster } from './components/ui/sonner';

const AppContent: React.FC = () => {
  const { currentUser } = useAppContext();

  // If no user is logged in, show login page
  if (!currentUser) {
    return <LoginPage />;
  }

  // Route to appropriate dashboard based on user role
  switch (currentUser.role) {
    case 'student':
      return <StudentDashboard />;
    case 'security':
      return <SecurityDashboard />;
    case 'warden':
      return <WardenDashboard />;
    default:
      return <LoginPage />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background text-foreground">
        <AppContent />
        <Toaster />
      </div>
    </AppProvider>
  );
}
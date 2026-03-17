import React from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import DailyDashboard from './pages/DailyDashboard';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) return null;

  return user ? <DailyDashboard /> : <Login />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

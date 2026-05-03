/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, type ReactNode } from 'react';
import { cn } from './lib/utils';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { MerchantDetailsPage } from './pages/MerchantDetailsPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { useAuthStore } from './store/useAuthStore';

function DashboardLayout({ children, isDark, onToggleTheme }: { children: ReactNode; isDark: boolean; onToggleTheme: () => void }) {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <div className="ml-64 min-h-screen flex flex-col">
        <Header isDark={isDark} onToggleTheme={onToggleTheme} />
        <main className="flex-1 p-8 overflow-x-hidden custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const { isAuthenticated } = useAuthStore();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <DashboardPage />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/directory" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <DirectoryPage />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/merchant/:id" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <MerchantDetailsPage />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/audit-logs" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <AuditLogsPage />
            </DashboardLayout>
          } 
        />
        {/* Placeholder routes */}
        <Route 
          path="/billing" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <div className="flex items-center justify-center h-full text-outline uppercase font-ui font-bold tracking-widest">Billing Exceptions View</div>
            </DashboardLayout>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <div className="flex items-center justify-center h-full text-outline uppercase font-ui font-bold tracking-widest">Platform Settings</div>
            </DashboardLayout>
          } 
        />
        <Route 
          path="/support" 
          element={
            <DashboardLayout isDark={isDark} onToggleTheme={toggleTheme}>
              <div className="flex items-center justify-center h-full text-outline uppercase font-ui font-bold tracking-widest">Support Portal</div>
            </DashboardLayout>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}


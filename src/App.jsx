
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import MainLayout from '@/components/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import PaymentsPage from '@/pages/PaymentsPage';
import WalletsPage from '@/pages/WalletsPage';
import ProfilePage from '@/pages/ProfilePage';
import SettingsPage from '@/pages/SettingsPage';
import { DataProvider } from '@/contexts/DataContext';

function App() {
  return (
    <DataProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/wallets" element={<WalletsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </MainLayout>
        <Toaster />
      </Router>
    </DataProvider>
  );
}

export default App;

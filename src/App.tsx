import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import DashboardPage from './pages/DashboardPage';
import MedicinesPage from './pages/MedicinesPage';
import RemindersPage from './pages/RemindersPage';
import FamilyPage from './pages/FamilyPage';

type Tab = 'dashboard' | 'medicines' | 'reminders' | 'family';

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':  return <DashboardPage />;
      case 'medicines':  return <MedicinesPage />;
      case 'reminders':  return <RemindersPage />;
      case 'family':     return <FamilyPage />;
      default:           return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Decorative background blobs */}
      <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-20 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      {/* App layout */}
      <Header />
      <div className="flex-1 relative">
        {renderPage()}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as Tab)} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

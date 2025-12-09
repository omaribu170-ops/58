import React from 'react';
import Sidebar from './components/Sidebar';
import { Routes, Route } from 'react-router-dom';
import ActiveSessions from './pages/ActiveSessions';
import TablesManager from './pages/TablesManager';
import MembersManager from './pages/MembersManager';
import Statistics from './pages/Statistics';
import EntertainmentHub from './pages/EntertainmentHub';
import TasksAndCleaning from './pages/TasksAndCleaning';
import PWAAuth from './pages/pwa/PWAAuth';
import PWAHome from './pages/pwa/PWAHome';
import SamidaAI from './pages/pwa/SamidaAI';
import Pomodoro from './pages/pwa/Pomodoro';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();
  const isPWA = location.pathname.startsWith('/pwa');

  if (isPWA) {
    return (
      <Routes>
        <Route path="/pwa/auth" element={<PWAAuth />} />
        <Route path="/pwa/home" element={<PWAHome />} />
        <Route path="/pwa/samida" element={<SamidaAI />} />
        <Route path="/pwa/pomodoro" element={<Pomodoro />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar on the Right (RTL) */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 mr-64 p-8">
        <Routes>
          <Route path="/" element={<ActiveSessions />} />
          <Route path="/tables" element={<TablesManager />} />
          <Route path="/members" element={<MembersManager />} />
          <Route path="/stats" element={<Statistics />} />
          <Route path="/games" element={<EntertainmentHub />} />
          <Route path="/tasks" element={<TasksAndCleaning />} />
          <Route path="*" element={<div className="text-white text-2xl">صفحة قيد الإنشاء</div>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

import React from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import RoadmapPage from './pages/RoadmapPage';
import DashboardPage from './pages/DashboardPage';
import SkillTreePage from './pages/SkillTreePage';
import NoSkillPage from './pages/NoSkillPage';

const App: React.FC = () => {
  return (
    <AppProvider>
      <MemoryRouter>
        <div className="flex h-screen bg-gray-900 text-gray-200 font-sans">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-900">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/skill-tree" element={<SkillTreePage />} />
              <Route path="/no-skill" element={<NoSkillPage />} />
            </Routes>
          </main>
        </div>
      </MemoryRouter>
    </AppProvider>
  );
};

export default App;
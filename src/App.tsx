import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ProjectsTable } from './components/ProjectsTable';
import { BudgetView } from './components/BudgetView';
import { GeographicView } from './components/GeographicView';
import { ReportsView } from './components/ReportsView';
import { Login } from './components/Login';
import { useAuth } from './context/AuthContext';
import { ProjectDetails } from './components/ProjectDetails';

type ViewType = 'dashboard' | 'projects' | 'budget' | 'geographic' | 'reports' | 'login' | 'projectDetails';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { isAuthenticated } = useAuth();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const renderCurrentView = () => {
    if (!isAuthenticated && currentView !== 'login') {
      return <Login onSuccess={() => setCurrentView('dashboard')} />;
    }
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return <ProjectsTable onViewProject={(id) => { setSelectedProjectId(id); setCurrentView('projectDetails'); }} />;
      case 'budget':
        return <BudgetView />;
      case 'geographic':
        return <GeographicView />;
      case 'reports':
        return <ReportsView />;
      case 'login':
        return <Login onSuccess={() => setCurrentView('dashboard')} />;
      case 'projectDetails':
        return selectedProjectId ? <ProjectDetails projectId={selectedProjectId} /> : <Dashboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar 
          isOpen={sidebarOpen} 
          currentView={currentView} 
          onViewChange={setCurrentView} 
        />
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'} pt-16`}>
          <div className="p-6">
            {renderCurrentView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
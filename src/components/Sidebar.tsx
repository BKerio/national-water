import React from 'react';
import { 
  LayoutDashboard, 
  FolderOpen, 
  DollarSign, 
  MapPin, 
  FileText, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../context/ProjectsContext';

interface SidebarProps {
  isOpen: boolean;
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentView, onViewChange }) => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { projects } = useProjects();
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', count: null as number | null },
    { id: 'projects', icon: FolderOpen, label: 'Projects', count: projects.length },
    { id: 'budget', icon: DollarSign, label: 'Budget', count: null as number | null },
    { id: 'geographic', icon: MapPin, label: 'Geographic', count: null as number | null },
    { id: 'reports', icon: FileText, label: 'Reports', count: 12 },
  ];

  return (
    <aside className={`fixed left-0 top-16 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                currentView === item.id
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`h-5 w-5 ${currentView === item.id ? 'text-blue-700' : 'text-gray-500'}`} />
              {isOpen && (
                <>
                  <span className="font-medium">{item.label}</span>
                  {item.count && (
                    <span className="ml-auto bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </nav>
        
        {isOpen && (
          <div className="mt-8 pt-8 border-t border-gray-200">
            {!isAuthenticated ? (
              <button
                onClick={() => onViewChange('login')}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Settings className="h-5 w-5 text-gray-500" />
                <span className="font-medium">Login</span>
              </button>
            ) : (
              <div className="space-y-2">
                <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                  <Settings className="h-5 w-5 text-gray-500" />
                  <span className="font-medium">Settings</span>
                </button>
                <button
                  onClick={() => logout()}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5 text-gray-500" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
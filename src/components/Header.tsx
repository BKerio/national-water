import React from 'react';
import { Menu, Bell, Search, User, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { isAuthenticated, user, logout } = useAuth();
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">NW</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">National Water PMTS</h1>
              <p className="text-xs text-gray-500">Project Management Tracking System</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search projects..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors relative">
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
          </button>
          <div className="flex items-center space-x-2 pl-4 border-l border-gray-200">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-gray-600" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900">{isAuthenticated ? user?.username : 'Guest'}</p>
              <p className="text-gray-500">{isAuthenticated ? 'Ministry of Water' : 'Not signed in'}</p>
            </div>
            {isAuthenticated ? (
              <button onClick={logout} className="ml-2 p-2 hover:bg-gray-100 rounded-md transition-colors" title="Logout">
                <LogOut className="h-4 w-4 text-gray-600" />
              </button>
            ) : (
              <div className="ml-2 p-2 text-gray-500 flex items-center" title="Login from sidebar">
                <LogIn className="h-4 w-4" />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
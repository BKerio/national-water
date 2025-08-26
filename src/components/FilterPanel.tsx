import React from 'react';
import { Filter, Download, RefreshCw } from 'lucide-react';

interface FilterPanelProps {
  filters: {
    region: string;
    department: string;
    fundingSource: string;
    financialYear: string;
  };
  onFiltersChange: (filters: any) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFiltersChange }) => {
  const updateFilter = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <select 
            value={filters.region} 
            onChange={(e) => updateFilter('region', e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Regions</option>
            <option value="central">Central</option>
            <option value="coast">Coast</option>
            <option value="eastern">Eastern</option>
            <option value="nairobi">Nairobi</option>
            <option value="north-eastern">North Eastern</option>
            <option value="nyanza">Nyanza</option>
            <option value="rift-valley">Rift Valley</option>
            <option value="western">Western</option>
          </select>

          <select 
            value={filters.department} 
            onChange={(e) => updateFilter('department', e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Departments</option>
            <option value="water-supply">Water Supply</option>
            <option value="sanitation">Sanitation</option>
            <option value="infrastructure">Infrastructure</option>
            <option value="rural-development">Rural Development</option>
          </select>

          <select 
            value={filters.fundingSource} 
            onChange={(e) => updateFilter('fundingSource', e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Funding Sources</option>
            <option value="government">Government</option>
            <option value="world-bank">World Bank</option>
            <option value="african-development-bank">African Development Bank</option>
            <option value="bilateral">Bilateral Partners</option>
            <option value="private">Private Sector</option>
          </select>

          <select 
            value={filters.financialYear} 
            onChange={(e) => updateFilter('financialYear', e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="2024">FY 2024</option>
            <option value="2023">FY 2023</option>
            <option value="2022">FY 2022</option>
            <option value="all">All Years</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>
    </div>
  );
};
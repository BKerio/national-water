import React, { useState } from 'react';
import { StatsCards } from './StatsCards';
import { ProjectStatusChart } from './ProjectStatusChart';
import { BudgetChart } from './BudgetChart';
import { RecentProjects } from './RecentProjects';
import { RegionalBreakdown } from './RegionalBreakdown';
import { FilterPanel } from './FilterPanel';

export const Dashboard: React.FC = () => {
  const [filters, setFilters] = useState({
    region: 'all',
    department: 'all',
    fundingSource: 'all',
    financialYear: '2024'
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Project Dashboard</h1>
          <p className="text-gray-600">Monitor and track water infrastructure projects across Kenya</p>
        </div>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      <FilterPanel filters={filters} onFiltersChange={setFilters} />

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectStatusChart />
        <BudgetChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentProjects />
        </div>
        <div>
          <RegionalBreakdown />
        </div>
      </div>
    </div>
  );
};
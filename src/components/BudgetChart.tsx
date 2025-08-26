import React, { useMemo } from 'react';
import { useProjects } from '../context/ProjectsContext';

export const BudgetChart: React.FC = () => {
  const { projects } = useProjects();
  const budgetData = useMemo(() => {
    const byDept = projects.reduce((acc: Record<string, { allocated: number; utilized: number; color: string }>, p) => {
      const key = p.department || 'Other';
      if (!acc[key]) acc[key] = { allocated: 0, utilized: 0, color: 'bg-blue-500' };
      acc[key].allocated += p.budget / 1_000_000_000; // billions
      acc[key].utilized += p.utilized / 1_000_000_000; // billions
      return acc;
    }, {});
    const palette = ['bg-blue-500','bg-green-500','bg-purple-500','bg-yellow-500','bg-indigo-500','bg-teal-500','bg-pink-500'];
    return Object.entries(byDept).map(([department, values], idx) => ({ department, allocated: Number(values.allocated.toFixed(1)), utilized: Number(values.utilized.toFixed(1)), color: palette[idx % palette.length] }));
  }, [projects]);
  const maxValue = budgetData.length ? Math.max(...budgetData.map(d => d.allocated)) : 1;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Budget Utilization (KSh Billions)</h3>
        <select className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>FY 2024</option>
          <option>FY 2023</option>
          <option>FY 2022</option>
        </select>
      </div>

      <div className="space-y-6">
        {budgetData.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{item.department}</span>
              <span className="text-sm text-gray-600">
                {((item.utilized / item.allocated) * 100).toFixed(1)}% utilized
              </span>
            </div>
            <div className="relative">
              <div className="bg-gray-200 rounded-full h-6">
                <div 
                  className="bg-gray-300 rounded-full h-6 flex items-center"
                  style={{ width: `${(item.allocated / maxValue) * 100}%` }}
                >
                  <div 
                    className={`${item.color} rounded-full h-6 flex items-center justify-end pr-2`}
                    style={{ width: `${(item.utilized / item.allocated) * 100}%` }}
                  >
                    <span className="text-xs font-medium text-white">
                      {item.utilized}B
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between mt-1 text-xs text-gray-500">
                <span>Utilized: KSh {item.utilized}B</span>
                <span>Allocated: KSh {item.allocated}B</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Total Allocated:</span>
            <span className="font-semibold text-gray-900 ml-2">KSh 45.2B</span>
          </div>
          <div>
            <span className="text-gray-600">Total Utilized:</span>
            <span className="font-semibold text-gray-900 ml-2">KSh 36.4B</span>
          </div>
        </div>
      </div>
    </div>
  );
};
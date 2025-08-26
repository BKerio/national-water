import React, { useMemo } from 'react';
import { useProjects } from '../context/ProjectsContext';

export const ProjectStatusChart: React.FC = () => {
  const { projects } = useProjects();
  const statusData = useMemo(() => {
    const total = projects.length || 1;
    const byStatus: Record<string, number> = projects.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const items = [
      { key: 'completed', name: 'Completed', color: 'bg-green-500' },
      { key: 'ongoing', name: 'Ongoing', color: 'bg-yellow-500' },
      { key: 'under-procurement', name: 'Under Procurement', color: 'bg-purple-500' },
      { key: 'not-started', name: 'Not Started', color: 'bg-gray-500' },
      { key: 'stalled', name: 'Stalled', color: 'bg-red-500' },
    ];
    return items.map(i => ({ name: i.name, value: byStatus[i.key] || 0, color: i.color, percentage: Math.round(((byStatus[i.key] || 0) / total) * 100) }));
  }, [projects]);
  const totalProjects = projects.length;
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Project Status Distribution</h3>
        <select className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All Regions</option>
          <option>Central</option>
          <option>Coast</option>
          <option>Eastern</option>
          <option>Nairobi</option>
          <option>North Eastern</option>
          <option>Nyanza</option>
          <option>Rift Valley</option>
          <option>Western</option>
        </select>
      </div>

      <div className="space-y-4">
        {statusData.map((status, index) => (
          <div key={index} className="flex items-center">
            <div className="flex items-center flex-1">
              <div className={`w-4 h-4 rounded-sm ${status.color} mr-3`}></div>
              <span className="text-sm font-medium text-gray-700 w-32">{status.name}</span>
              <div className="flex-1 mx-4">
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${status.color}`}
                    style={{ width: `${status.percentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900">{status.value}</span>
                <span className="text-xs text-gray-500 ml-1">({status.percentage}%)</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Projects</span>
          <span className="font-semibold text-gray-900">{totalProjects}</span>
        </div>
      </div>
    </div>
  );
};
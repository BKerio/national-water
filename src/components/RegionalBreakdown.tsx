import React from 'react';

const regionalData = [
  { region: 'Central', projects: 45, budget: 8.2, completion: 78 },
  { region: 'Rift Valley', projects: 52, budget: 12.1, completion: 65 },
  { region: 'Eastern', projects: 38, budget: 7.8, completion: 82 },
  { region: 'Coast', projects: 29, budget: 9.3, completion: 71 },
  { region: 'Western', projects: 31, budget: 4.9, completion: 85 },
  { region: 'Nyanza', projects: 28, budget: 6.2, completion: 73 },
  { region: 'North Eastern', projects: 18, budget: 3.4, completion: 56 },
  { region: 'Nairobi', projects: 6, budget: 2.8, completion: 90 }
];

export const RegionalBreakdown: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Regional Breakdown</h3>
        <select className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>All Departments</option>
          <option>Water Supply</option>
          <option>Sanitation</option>
          <option>Infrastructure</option>
          <option>Rural Development</option>
        </select>
      </div>

      <div className="space-y-4">
        {regionalData.map((region, index) => (
          <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-900">{region.region}</span>
              <span className="text-xs text-gray-500">{region.projects} projects</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs text-gray-600 mb-2">
              <div>Budget: KSh {region.budget}B</div>
              <div>Completion: {region.completion}%</div>
            </div>
            
            <div className="bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-full h-2"
                style={{ width: `${region.completion}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            View Detailed Regional Report
          </button>
        </div>
      </div>
    </div>
  );
};
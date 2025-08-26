import React, { useState } from 'react';
import { MapPin, BarChart3, Layers, Search } from 'lucide-react';

const regionData = [
  { 
    region: 'Central', 
    projects: 45, 
    completed: 35, 
    ongoing: 8, 
    stalled: 2,
    budget: 8200000000,
    coords: { x: 45, y: 35 }
  },
  { 
    region: 'Rift Valley', 
    projects: 52, 
    completed: 34, 
    ongoing: 12, 
    stalled: 6,
    budget: 12100000000,
    coords: { x: 35, y: 45 }
  },
  { 
    region: 'Eastern', 
    projects: 38, 
    completed: 31, 
    ongoing: 5, 
    stalled: 2,
    budget: 7800000000,
    coords: { x: 65, y: 40 }
  },
  { 
    region: 'Coast', 
    projects: 29, 
    completed: 20, 
    ongoing: 7, 
    stalled: 2,
    budget: 9300000000,
    coords: { x: 75, y: 70 }
  },
  { 
    region: 'Western', 
    projects: 31, 
    completed: 26, 
    ongoing: 4, 
    stalled: 1,
    budget: 4900000000,
    coords: { x: 20, y: 30 }
  },
  { 
    region: 'Nyanza', 
    projects: 28, 
    completed: 20, 
    ongoing: 6, 
    stalled: 2,
    budget: 6200000000,
    coords: { x: 25, y: 55 }
  },
  { 
    region: 'North Eastern', 
    projects: 18, 
    completed: 10, 
    ongoing: 6, 
    stalled: 2,
    budget: 3400000000,
    coords: { x: 70, y: 20 }
  },
  { 
    region: 'Nairobi', 
    projects: 6, 
    completed: 5, 
    ongoing: 1, 
    stalled: 0,
    budget: 2800000000,
    coords: { x: 50, y: 45 }
  }
];

const formatCurrency = (amount: number) => {
  return `KSh ${(amount / 1000000000).toFixed(1)}B`;
};

export const GeographicView: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'projects' | 'budget'>('projects');

  const getCircleSize = (region: any) => {
    if (viewMode === 'projects') {
      return Math.max(20, (region.projects / 52) * 40);
    } else {
      return Math.max(20, (region.budget / 12100000000) * 40);
    }
  };

  const getCircleColor = (region: any) => {
    const completionRate = (region.completed / region.projects) * 100;
    if (completionRate >= 80) return 'fill-green-500';
    if (completionRate >= 60) return 'fill-yellow-500';
    return 'fill-red-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Geographic Distribution</h1>
          <p className="text-gray-600">Visualize project distribution and performance across regions</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('projects')}
              className={`px-3 py-2 text-sm rounded-md transition-colors ${
                viewMode === 'projects' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="h-4 w-4 inline mr-1" />
              Projects
            </button>
            <button
              onClick={() => setViewMode('budget')}
              className={`px-3 py-2 text-sm rounded-md transition-colors ${
                viewMode === 'budget' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Layers className="h-4 w-4 inline mr-1" />
              Budget
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Kenya Regions Map</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>High Performance (≥80%)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span>Medium (60-79%)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span>Low (&lt;60%)</span>
                </div>
              </div>
            </div>

            {/* Simplified Kenya Map */}
            <div className="relative bg-gray-50 rounded-lg h-96 border">
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full"
                style={{ background: 'linear-gradient(45deg, #f8fafc 25%, transparent 25%), linear-gradient(-45deg, #f8fafc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f8fafc 75%), linear-gradient(-45deg, transparent 75%, #f8fafc 75%)', backgroundSize: '20px 20px' }}
              >
                {regionData.map((region) => (
                  <g key={region.region}>
                    <circle
                      cx={region.coords.x}
                      cy={region.coords.y}
                      r={getCircleSize(region) / 4}
                      className={`${getCircleColor(region)} opacity-70 cursor-pointer hover:opacity-90 transition-opacity`}
                      onClick={() => setSelectedRegion(region.region)}
                    />
                    <text
                      x={region.coords.x}
                      y={region.coords.y + (getCircleSize(region) / 3) + 2}
                      className="fill-gray-700 text-xs font-medium"
                      textAnchor="middle"
                    >
                      {region.region}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <p>Circle size represents {viewMode === 'projects' ? 'number of projects' : 'budget allocation'}. 
              Color indicates completion rate performance.</p>
            </div>
          </div>
        </div>

        {/* Regional Statistics */}
        <div className="space-y-6">
          {/* Search/Filter */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search regions..."
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Regional List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Regional Overview</h3>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {regionData
                .sort((a, b) => b.projects - a.projects)
                .map((region, index) => (
                <div
                  key={region.region}
                  className={`p-4 border-b border-gray-100 last:border-b-0 cursor-pointer transition-colors ${
                    selectedRegion === region.region ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedRegion(region.region)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{region.region}</span>
                    <MapPin className="h-4 w-4 text-gray-400" />
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Total Projects:</span>
                      <span className="font-medium">{region.projects}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Completed:</span>
                      <span className="font-medium text-green-600">{region.completed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ongoing:</span>
                      <span className="font-medium text-yellow-600">{region.ongoing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Budget:</span>
                      <span className="font-medium">{formatCurrency(region.budget)}</span>
                    </div>
                  </div>

                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Completion Rate</span>
                      <span>{((region.completed / region.projects) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          (region.completed / region.projects) * 100 >= 80 ? 'bg-green-500' :
                          (region.completed / region.projects) * 100 >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${(region.completed / region.projects) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Region Details */}
      {selectedRegion && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {selectedRegion} Region Details
          </h3>
          {(() => {
            const region = regionData.find(r => r.region === selectedRegion);
            if (!region) return null;
            
            return (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{region.projects}</div>
                  <div className="text-sm text-gray-600">Total Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{region.completed}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{region.ongoing}</div>
                  <div className="text-sm text-gray-600">Ongoing</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{formatCurrency(region.budget)}</div>
                  <div className="text-sm text-gray-600">Total Budget</div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
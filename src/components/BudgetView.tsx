import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const budgetOverview = {
  totalAllocated: 45200000000,
  totalUtilized: 36400000000,
  totalCommitted: 7200000000,
  availableBalance: 1600000000
};

const departmentBudgets = [
  {
    department: 'Water Supply',
    allocated: 18500000000,
    utilized: 15200000000,
    committed: 2800000000,
    available: 500000000,
    projects: 89,
    utilizationRate: 82.2
  },
  {
    department: 'Sanitation',
    allocated: 12300000000,
    utilized: 9800000000,
    committed: 2000000000,
    available: 500000000,
    projects: 56,
    utilizationRate: 79.7
  },
  {
    department: 'Infrastructure',
    allocated: 8700000000,
    utilized: 7100000000,
    committed: 1200000000,
    available: 400000000,
    projects: 34,
    utilizationRate: 81.6
  },
  {
    department: 'Rural Development',
    allocated: 5700000000,
    utilized: 4300000000,
    committed: 1200000000,
    available: 200000000,
    projects: 68,
    utilizationRate: 75.4
  }
];

const formatCurrency = (amount: number) => {
  return `KSh ${(amount / 1000000000).toFixed(1)}B`;
};

export const BudgetView: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('2024');
  
  const utilizationPercentage = (budgetOverview.totalUtilized / budgetOverview.totalAllocated) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget Overview</h1>
          <p className="text-gray-600">Monitor budget allocation and utilization across all departments</p>
        </div>
        <select 
          value={selectedYear} 
          onChange={(e) => setSelectedYear(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="2024">Financial Year 2024</option>
          <option value="2023">Financial Year 2023</option>
          <option value="2022">Financial Year 2022</option>
        </select>
      </div>

      {/* Budget Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Allocated</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(budgetOverview.totalAllocated)}
              </p>
              <p className="text-sm text-blue-600 mt-2 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                +5.2% from last year
              </p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Utilized</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(budgetOverview.totalUtilized)}
              </p>
              <p className="text-sm text-green-600 mt-2 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                {utilizationPercentage.toFixed(1)}% utilized
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-500">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Committed</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(budgetOverview.totalCommitted)}
              </p>
              <p className="text-sm text-yellow-600 mt-2 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                Pending projects
              </p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500">
              <AlertCircle className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Available Balance</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(budgetOverview.availableBalance)}
              </p>
              <p className="text-sm text-red-600 mt-2 flex items-center">
                <TrendingDown className="h-4 w-4 mr-1" />
                Limited remaining
              </p>
            </div>
            <div className="p-3 rounded-lg bg-red-500">
              <TrendingDown className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Department Budget Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Department Budget Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Allocated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilized
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Committed
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Available
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilization Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Projects
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {departmentBudgets.map((dept, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{dept.department}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatCurrency(dept.allocated)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatCurrency(dept.utilized)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatCurrency(dept.committed)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatCurrency(dept.available)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 mr-2">
                        <div className="bg-gray-200 rounded-full h-2 w-16">
                          <div 
                            className={`rounded-full h-2 ${
                              dept.utilizationRate >= 80 ? 'bg-green-500' : 
                              dept.utilizationRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${dept.utilizationRate}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{dept.utilizationRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{dept.projects}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Budget Alerts */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Alerts & Recommendations</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-yellow-800">High Utilization Alert</h4>
              <p className="text-sm text-yellow-700 mt-1">
                Water Supply department has utilized 82.2% of allocated budget. Consider budget reallocation if needed.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-red-800">Low Available Balance</h4>
              <p className="text-sm text-red-700 mt-1">
                Overall available balance is only KSh 1.6B (3.5% of total allocation). Monitor spending closely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
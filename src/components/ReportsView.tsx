import React, { useState } from 'react';
import { Download, Calendar, Filter, FileText, BarChart, PieChart, TrendingUp } from 'lucide-react';

const availableReports = [
  {
    id: 1,
    title: 'Monthly Project Progress Report',
    description: 'Comprehensive overview of project status and milestones achieved',
    type: 'Progress',
    lastGenerated: '2024-01-15',
    size: '2.4 MB',
    format: 'PDF'
  },
  {
    id: 2,
    title: 'Budget Utilization Analysis',
    description: 'Detailed analysis of budget allocation and expenditure patterns',
    type: 'Financial',
    lastGenerated: '2024-01-10',
    size: '1.8 MB',
    format: 'Excel'
  },
  {
    id: 3,
    title: 'Regional Performance Dashboard',
    description: 'Performance metrics and KPIs by region and department',
    type: 'Performance',
    lastGenerated: '2024-01-12',
    size: '3.1 MB',
    format: 'PDF'
  },
  {
    id: 4,
    title: 'Quarterly Executive Summary',
    description: 'High-level summary for executive leadership and stakeholders',
    type: 'Executive',
    lastGenerated: '2024-01-01',
    size: '1.2 MB',
    format: 'PDF'
  }
];

const reportTemplates = [
  { name: 'Project Status Report', icon: BarChart, description: 'Current status of all projects' },
  { name: 'Budget Report', icon: PieChart, description: 'Financial overview and utilization' },
  { name: 'Performance Analysis', icon: TrendingUp, description: 'KPIs and performance metrics' },
  { name: 'Custom Report', icon: FileText, description: 'Build your own custom report' }
];

export const ReportsView: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [selectedReportType, setSelectedReportType] = useState('all');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate comprehensive reports and export data for analysis</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          <FileText className="h-4 w-4" />
          <span>Generate New Report</span>
        </button>
      </div>

      {/* Report Generation Panel */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Custom Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select 
              value={selectedReportType}
              onChange={(e) => setSelectedReportType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Projects</option>
              <option value="progress">Progress Report</option>
              <option value="financial">Financial Report</option>
              <option value="performance">Performance Report</option>
              <option value="executive">Executive Summary</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
            <select 
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
              <option value="json">JSON</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Generate</span>
            </button>
          </div>
        </div>

        {/* Quick Report Templates */}
        <div className="border-t border-gray-200 pt-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Templates</h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {reportTemplates.map((template, index) => (
              <button
                key={index}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-colors"
              >
                <template.icon className="h-8 w-8 text-blue-600 mb-2" />
                <span className="text-sm font-medium text-gray-900">{template.name}</span>
                <span className="text-xs text-gray-500 text-center mt-1">{template.description}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Available Reports */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Available Reports</h3>
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-1 px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                <Calendar className="h-4 w-4" />
                <span>Date Range</span>
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {availableReports.map((report) => (
            <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{report.title}</h4>
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {report.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{report.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Generated: {new Date(report.lastGenerated).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FileText className="h-4 w-4" />
                      <span>{report.format} • {report.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button className="flex items-center space-x-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Reports Generated</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">127</p>
              <p className="text-sm text-green-600 mt-1">+12 this month</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500">
              <FileText className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Downloads</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">2,341</p>
              <p className="text-sm text-green-600 mt-1">+8.3% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500">
              <Download className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Scheduled Reports</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">18</p>
              <p className="text-sm text-blue-600 mt-1">5 due this week</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-500">
              <Calendar className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Data Export</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">456GB</p>
              <p className="text-sm text-gray-600 mt-1">Total exported</p>
            </div>
            <div className="p-3 rounded-lg bg-teal-500">
              <BarChart className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
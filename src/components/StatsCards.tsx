import React, { useMemo } from 'react';
import { 
  FolderOpen, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Pause,
  ShoppingCart,
  DollarSign,
  TrendingUp
} from 'lucide-react';

import { useProjects } from '../context/ProjectsContext';

export const StatsCards: React.FC = () => {
  const { projects } = useProjects();
  const stats = useMemo(() => {
    const total = projects.length;
    const byStatus = projects.reduce((acc: Record<string, number>, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {});
    const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
    const totalUtilized = projects.reduce((sum, p) => sum + p.utilized, 0);
    const successRate = total ? Math.round(((byStatus['completed'] || 0) / total) * 1000) / 10 : 0;
    return [
      { title: 'Total Projects', value: String(total), change: '', changeType: 'increase' as const, icon: FolderOpen, color: 'bg-blue-500' },
      { title: 'Completed', value: String(byStatus['completed'] || 0), change: '', changeType: 'increase' as const, icon: CheckCircle, color: 'bg-green-500' },
      { title: 'Ongoing', value: String(byStatus['ongoing'] || 0), change: '', changeType: 'increase' as const, icon: Clock, color: 'bg-yellow-500' },
      { title: 'Stalled', value: String(byStatus['stalled'] || 0), change: '', changeType: 'decrease' as const, icon: Pause, color: 'bg-red-500' },
      { title: 'Under Procurement', value: String(byStatus['under-procurement'] || 0), change: '', changeType: 'increase' as const, icon: ShoppingCart, color: 'bg-purple-500' },
      { title: 'Not Started', value: String(byStatus['not-started'] || 0), change: '', changeType: 'decrease' as const, icon: XCircle, color: 'bg-gray-500' },
      { title: 'Total Budget', value: `KSh ${(totalBudget/1_000_000_000).toFixed(1)}B`, change: `${totalBudget ? ((totalUtilized/totalBudget)*100).toFixed(1) : '0'}% utilization`, changeType: 'increase' as const, icon: DollarSign, color: 'bg-indigo-500' },
      { title: 'Success Rate', value: `${successRate}%`, change: '', changeType: 'increase' as const, icon: TrendingUp, color: 'bg-teal-500' },
    ];
  }, [projects]);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              <p className={`text-sm mt-2 flex items-center ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`h-4 w-4 mr-1 ${
                  stat.changeType === 'decrease' ? 'transform rotate-180' : ''
                }`} />
                {stat.change}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
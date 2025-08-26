import React, { useMemo, useState } from 'react';
import { Search, Filter, Eye, Edit, Download, Plus, Trash2, Save, X } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { useAuth } from '../context/AuthContext';

type EditableProject = {
  id: string;
  name: string;
  location: string;
  department: string;
  status: string;
  budget: string;
  utilized: string;
  progress: string;
  startDate: string;
  endDate: string;
  manager: string;
  fundingSource: string;
};

export const ProjectsTable: React.FC<{ onViewProject?: (id: string) => void }> = ({ onViewProject }) => {
  const { projects, addProject, updateProject, deleteProject } = useProjects();
  const { isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<EditableProject | null>(null);

  const formatCurrency = (amount: number) => {
    return `KSh ${(amount / 1000000000).toFixed(1)}B`;
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      'completed': 'bg-green-100 text-green-800',
      'ongoing': 'bg-yellow-100 text-yellow-800',
      'stalled': 'bg-red-100 text-red-800',
      'under-procurement': 'bg-purple-100 text-purple-800',
      'not-started': 'bg-gray-100 text-gray-800'
    };
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses]}`}>
        {status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
      </span>
    );
  };

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = [p.name, p.id, p.location].some(text =>
        text.toLowerCase().includes(searchTerm.toLowerCase())
      );
      const matchesStatus = statusFilter === 'all' ? true : p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchTerm, statusFilter]);

  const startAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setDraft({
      id: '',
      name: '',
      location: '',
      department: '',
      status: 'not-started',
      budget: '0',
      utilized: '0',
      progress: '0',
      startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date().toISOString().slice(0, 10),
      manager: '',
      fundingSource: '',
    });
  };

  const startEdit = (id: string) => {
    const p = projects.find(pr => pr.id === id);
    if (!p) return;
    setEditingId(id);
    setIsAdding(false);
    setDraft({
      id: p.id,
      name: p.name,
      location: p.location,
      department: p.department,
      status: p.status,
      budget: String(p.budget),
      utilized: String(p.utilized),
      progress: String(p.progress),
      startDate: p.startDate,
      endDate: p.endDate,
      manager: p.manager,
      fundingSource: p.fundingSource,
    });
  };

  const cancelDraft = () => {
    setIsAdding(false);
    setEditingId(null);
    setDraft(null);
  };

  const saveDraft = () => {
    if (!draft) return;
    const normalized = {
      id: draft.id.trim(),
      name: draft.name.trim(),
      location: draft.location.trim(),
      department: draft.department.trim(),
      status: draft.status as any,
      budget: Number(draft.budget),
      utilized: Number(draft.utilized),
      progress: Number(draft.progress),
      startDate: draft.startDate,
      endDate: draft.endDate,
      manager: draft.manager.trim(),
      fundingSource: draft.fundingSource.trim(),
    };
    if (editingId) {
      updateProject(editingId, normalized);
    } else {
      addProject(normalized as any);
    }
    cancelDraft();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects Management</h1>
          <p className="text-gray-600">View and manage all water infrastructure projects</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export Projects</span>
          </button>
          {isAdmin && (
            <button onClick={startAdd} className="flex items-center space-x-1 px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Add Project</span>
            </button>
          )}
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search projects by name, ID, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="ongoing">Ongoing</option>
            <option value="stalled">Stalled</option>
            <option value="under-procurement">Under Procurement</option>
            <option value="not-started">Not Started</option>
          </select>
          <button className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
            <Filter className="h-4 w-4" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Add / Edit Form */}
      {(isAdding || editingId) && draft && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Project ID" value={draft.id} onChange={(e) => setDraft({ ...draft, id: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Location" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Department" value={draft.department} onChange={(e) => setDraft({ ...draft, department: e.target.value })} />
            <select className="border border-gray-300 rounded-md px-3 py-2" value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
              <option value="stalled">Stalled</option>
              <option value="under-procurement">Under Procurement</option>
              <option value="not-started">Not Started</option>
            </select>
            <input className="border border-gray-300 rounded-md px-3 py-2" type="number" placeholder="Budget" value={draft.budget} onChange={(e) => setDraft({ ...draft, budget: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" type="number" placeholder="Utilized" value={draft.utilized} onChange={(e) => setDraft({ ...draft, utilized: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" type="number" placeholder="Progress %" value={draft.progress} onChange={(e) => setDraft({ ...draft, progress: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" type="date" placeholder="Start Date" value={draft.startDate} onChange={(e) => setDraft({ ...draft, startDate: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" type="date" placeholder="End Date" value={draft.endDate} onChange={(e) => setDraft({ ...draft, endDate: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Manager" value={draft.manager} onChange={(e) => setDraft({ ...draft, manager: e.target.value })} />
            <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Funding Source" value={draft.fundingSource} onChange={(e) => setDraft({ ...draft, fundingSource: e.target.value })} />
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <button onClick={saveDraft} className="flex items-center space-x-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
              <Save className="h-4 w-4" />
              <span>Save</span>
            </button>
            <button onClick={cancelDraft} className="flex items-center space-x-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}

      {/* Projects Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Project Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Budget & Utilization
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timeline
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filtered.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{project.name}</div>
                      <div className="text-sm text-gray-500">ID: {project.id}</div>
                      <div className="text-sm text-gray-500">{project.location} • {project.department}</div>
                      <div className="text-sm text-gray-500">Manager: {project.manager}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(project.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div>Budget: {formatCurrency(project.budget)}</div>
                      <div>Utilized: {formatCurrency(project.utilized)}</div>
                      <div className="text-xs text-gray-500">
                        {((project.utilized / project.budget) * 100).toFixed(1)}% utilized
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 mr-2">
                        <div className="bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 rounded-full h-2"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-900 font-medium">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>Start: {new Date(project.startDate).toLocaleDateString()}</div>
                    <div>End: {new Date(project.endDate).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => onViewProject?.(project.id)} className="text-blue-600 hover:text-blue-900" title="View details">
                        <Eye className="h-4 w-4" />
                      </button>
                      {isAdmin && (
                        <>
                          <button onClick={() => startEdit(project.id)} className="text-gray-600 hover:text-gray-900">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button onClick={() => deleteProject(project.id)} className="text-red-600 hover:text-red-800">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                <span className="font-medium">247</span> results
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                Previous
              </button>
              <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
                1
              </button>
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                2
              </button>
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                3
              </button>
              <button className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
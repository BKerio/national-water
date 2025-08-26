import React, { useMemo, useState } from 'react';
import { useProjects } from '../context/ProjectsContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Save, Trash2 } from 'lucide-react';

interface ProjectDetailsProps {
  projectId: string;
}

type TabKey = 'overview' | 'tasks' | 'milestones' | 'updates' | 'risks' | 'files';

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({ projectId }) => {
  const { getProjectById, updateProject, addTask, updateTask, deleteTask, addMilestone, updateMilestone, deleteMilestone, addUpdateLog, updateUpdateLog, deleteUpdateLog, addRisk, updateRisk, deleteRisk, addFile, deleteFile, generateId } = useProjects();
  const { isAdmin } = useAuth();
  const project = getProjectById(projectId);
  const [tab, setTab] = useState<TabKey>('overview');

  const progressColor = useMemo(() => {
    const p = project?.progress ?? 0;
    if (p >= 80) return 'bg-green-600';
    if (p >= 40) return 'bg-blue-600';
    return 'bg-yellow-600';
  }, [project]);

  if (!project) {
    return <div className="text-red-600">Project not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-gray-600">{project.id} • {project.location} • {project.department}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center space-x-6">
          <div className="flex-1">
            <div className="text-sm text-gray-600 mb-1">Overall Progress</div>
            <div className="bg-gray-200 rounded-full h-2">
              <div className={`${progressColor} rounded-full h-2`} style={{ width: `${project.progress}%` }} />
            </div>
            <div className="text-sm text-gray-900 mt-1 font-medium">{project.progress}%</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Status</div>
            <div className="text-sm font-medium">{project.status}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Budget</div>
            <div className="text-sm font-medium">KSh {(project.budget/1_000_000_000).toFixed(1)}B</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Utilized</div>
            <div className="text-sm font-medium">KSh {(project.utilized/1_000_000_000).toFixed(1)}B</div>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200 flex space-x-4">
        {(['overview','tasks','milestones','updates','risks','files'] as TabKey[]).map(k => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-2 -mb-px border-b-2 ${tab===k ? 'border-blue-600 text-blue-700' : 'border-transparent text-gray-600'} font-medium`}>
            {k[0].toUpperCase()+k.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-2">Timeline</div>
            <div className="text-sm">Start: {new Date(project.startDate).toLocaleDateString()}</div>
            <div className="text-sm">End: {new Date(project.endDate).toLocaleDateString()}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-2">Manager</div>
            <div className="text-sm">{project.manager}</div>
            <div className="text-sm text-gray-600 mt-2">Funding</div>
            <div className="text-sm">{project.fundingSource}</div>
          </div>
        </div>
      )}

      {tab === 'tasks' && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Tasks</div>
            {isAdmin && (
              <button onClick={() => addTask(project.id, { id: generateId('task'), title: 'New Task', status: 'todo' })} className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1">
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            )}
          </div>
          <div className="space-y-2">
            {project.tasks.map(t => (
              <div key={t.id} className="flex items-center justify-between border border-gray-200 rounded p-2">
                <div>
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="text-xs text-gray-600">{t.status}</div>
                </div>
                {isAdmin && (
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateTask(project.id, t.id, { status: t.status === 'todo' ? 'in-progress' : t.status === 'in-progress' ? 'done' : 'todo' })} className="px-2 py-1 text-xs border rounded">Cycle</button>
                    <button onClick={() => deleteTask(project.id, t.id)} className="px-2 py-1 text-xs text-red-600 border border-red-200 rounded">Delete</button>
                  </div>
                )}
              </div>
            ))}
            {project.tasks.length === 0 && (
              <div className="text-sm text-gray-500">No tasks yet</div>
            )}
          </div>
        </div>
      )}

      {tab === 'milestones' && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Milestones</div>
            {isAdmin && (
              <button onClick={() => addMilestone(project.id, { id: generateId('ms'), title: 'New Milestone', date: new Date().toISOString(), status: 'planned' })} className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1">
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            )}
          </div>
          <div className="space-y-2">
            {project.milestones.map(m => (
              <div key={m.id} className="flex items-center justify-between border border-gray-200 rounded p-2">
                <div>
                  <div className="text-sm font-medium">{m.title}</div>
                  <div className="text-xs text-gray-600">{new Date(m.date).toLocaleDateString()} • {m.status}</div>
                </div>
                {isAdmin && (
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateMilestone(project.id, m.id, { status: m.status === 'planned' ? 'achieved' : m.status === 'achieved' ? 'delayed' : 'planned' })} className="px-2 py-1 text-xs border rounded">Cycle</button>
                    <button onClick={() => deleteMilestone(project.id, m.id)} className="px-2 py-1 text-xs text-red-600 border border-red-200 rounded">Delete</button>
                  </div>
                )}
              </div>
            ))}
            {project.milestones.length === 0 && (
              <div className="text-sm text-gray-500">No milestones yet</div>
            )}
          </div>
        </div>
      )}

      {tab === 'updates' && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Progress Updates</div>
            {isAdmin && (
              <button onClick={() => addUpdateLog(project.id, { id: generateId('upd'), date: new Date().toISOString(), summary: 'New update' })} className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1">
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            )}
          </div>
          <div className="space-y-2">
            {project.updates.map(u => (
              <div key={u.id} className="flex items-center justify-between border border-gray-200 rounded p-2">
                <div>
                  <div className="text-sm font-medium">{u.summary}</div>
                  <div className="text-xs text-gray-600">{new Date(u.date).toLocaleString()}</div>
                </div>
                {isAdmin && (
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateUpdateLog(project.id, u.id, { summary: u.summary + ' (edited)' })} className="px-2 py-1 text-xs border rounded">Edit</button>
                    <button onClick={() => deleteUpdateLog(project.id, u.id)} className="px-2 py-1 text-xs text-red-600 border border-red-200 rounded">Delete</button>
                  </div>
                )}
              </div>
            ))}
            {project.updates.length === 0 && (
              <div className="text-sm text-gray-500">No updates yet</div>
            )}
          </div>
        </div>
      )}

      {tab === 'risks' && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Risks</div>
            {isAdmin && (
              <button onClick={() => addRisk(project.id, { id: generateId('risk'), title: 'New Risk', severity: 'medium', status: 'open' })} className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1">
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            )}
          </div>
          <div className="space-y-2">
            {project.risks.map(r => (
              <div key={r.id} className="flex items-center justify-between border border-gray-200 rounded p-2">
                <div>
                  <div className="text-sm font-medium">{r.title}</div>
                  <div className="text-xs text-gray-600">{r.severity} • {r.status}</div>
                </div>
                {isAdmin && (
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateRisk(project.id, r.id, { status: r.status === 'open' ? 'mitigating' : r.status === 'mitigating' ? 'closed' : 'open' })} className="px-2 py-1 text-xs border rounded">Cycle</button>
                    <button onClick={() => deleteRisk(project.id, r.id)} className="px-2 py-1 text-xs text-red-600 border border-red-200 rounded">Delete</button>
                  </div>
                )}
              </div>
            ))}
            {project.risks.length === 0 && (
              <div className="text-sm text-gray-500">No risks yet</div>
            )}
          </div>
        </div>
      )}

      {tab === 'files' && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Files</div>
            {isAdmin && (
              <button onClick={() => addFile(project.id, { id: generateId('file'), name: 'Document.pdf', url: '#', uploadedAt: new Date().toISOString() })} className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1">
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            )}
          </div>
          <div className="space-y-2">
            {project.files.map(f => (
              <div key={f.id} className="flex items-center justify-between border border-gray-200 rounded p-2">
                <a className="text-sm text-blue-700 hover:underline" href={f.url} target="_blank" rel="noreferrer">{f.name}</a>
                {isAdmin && (
                  <button onClick={() => deleteFile(project.id, f.id)} className="px-2 py-1 text-xs text-red-600 border border-red-200 rounded">Delete</button>
                )}
              </div>
            ))}
            {project.files.length === 0 && (
              <div className="text-sm text-gray-500">No files yet</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};



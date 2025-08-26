import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type ProjectStatus = 'completed' | 'ongoing' | 'stalled' | 'under-procurement' | 'not-started';

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'done';
  assignee?: string;
  dueDate?: string; // ISO
}

export interface MilestoneItem {
  id: string;
  title: string;
  description?: string;
  date: string; // ISO
  status: 'planned' | 'achieved' | 'delayed';
}

export interface UpdateLogItem {
  id: string;
  date: string; // ISO
  summary: string;
  details?: string;
}

export interface RiskItem {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  status: 'open' | 'mitigating' | 'closed';
  mitigation?: string;
}

export interface AttachmentItem {
  id: string;
  name: string;
  url: string;
  uploadedAt: string; // ISO
}

export interface Project {
  id: string;
  name: string;
  location: string;
  department: string;
  status: ProjectStatus;
  budget: number;
  utilized: number;
  progress: number; // 0-100
  startDate: string; // ISO date string
  endDate: string;   // ISO date string
  manager: string;
  fundingSource: string;
  tasks: TaskItem[];
  milestones: MilestoneItem[];
  updates: UpdateLogItem[];
  risks: RiskItem[];
  files: AttachmentItem[];
}

interface ProjectsContextValue {
  projects: Project[];
  getProjectById: (projectId: string) => Project | undefined;
  addProject: (project: Project) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  // Nested CRUD
  addTask: (projectId: string, task: TaskItem) => void;
  updateTask: (projectId: string, taskId: string, updates: Partial<TaskItem>) => void;
  deleteTask: (projectId: string, taskId: string) => void;
  addMilestone: (projectId: string, item: MilestoneItem) => void;
  updateMilestone: (projectId: string, itemId: string, updates: Partial<MilestoneItem>) => void;
  deleteMilestone: (projectId: string, itemId: string) => void;
  addUpdateLog: (projectId: string, item: UpdateLogItem) => void;
  updateUpdateLog: (projectId: string, itemId: string, updates: Partial<UpdateLogItem>) => void;
  deleteUpdateLog: (projectId: string, itemId: string) => void;
  addRisk: (projectId: string, item: RiskItem) => void;
  updateRisk: (projectId: string, itemId: string, updates: Partial<RiskItem>) => void;
  deleteRisk: (projectId: string, itemId: string) => void;
  addFile: (projectId: string, item: AttachmentItem) => void;
  deleteFile: (projectId: string, itemId: string) => void;
  generateId: (prefix: string) => string;
}

const ProjectsContext = createContext<ProjectsContextValue | undefined>(undefined);

const STORAGE_KEY = 'nw_projects';

const seedProjects: Project[] = [
  {
    id: 'NW-2024-001',
    name: 'Nairobi Water Supply Expansion Phase III',
    location: 'Nairobi County',
    department: 'Water Supply',
    status: 'ongoing',
    budget: 2300000000,
    utilized: 1495000000,
    progress: 65,
    startDate: '2024-01-15',
    endDate: '2025-12-31',
    manager: 'John Kamau',
    fundingSource: 'Government',
    tasks: [],
    milestones: [],
    updates: [],
    risks: [],
    files: [],
  },
];

export const ProjectsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Project[];
        setProjects(parsed);
        return;
      } catch (_) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setProjects(seedProjects);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProjects));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const generateId = useCallback((prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`, []);

  const getProjectById = useCallback((projectId: string) => projects.find(p => p.id === projectId), [projects]);

  const addProject = useCallback((project: Project) => {
    setProjects(prev => [project, ...prev]);
  }, []);

  const updateProject = useCallback((projectId: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => (p.id === projectId ? { ...p, ...updates } : p)));
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  }, []);

  // Helper to update nested array
  const updateNested = useCallback(<T,>(projectId: string, key: keyof Project, updater: (items: T[]) => T[]) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      const items = (p[key] as unknown as T[]) || [];
      return { ...p, [key]: updater(items) } as Project;
    }));
  }, []);

  // Tasks
  const addTask = useCallback((projectId: string, task: TaskItem) => {
    updateNested<TaskItem>(projectId, 'tasks', items => [task, ...items]);
  }, [updateNested]);
  const updateTask = useCallback((projectId: string, taskId: string, updates: Partial<TaskItem>) => {
    updateNested<TaskItem>(projectId, 'tasks', items => items.map(i => (i.id === taskId ? { ...i, ...updates } : i)));
  }, [updateNested]);
  const deleteTask = useCallback((projectId: string, taskId: string) => {
    updateNested<TaskItem>(projectId, 'tasks', items => items.filter(i => i.id !== taskId));
  }, [updateNested]);

  // Milestones
  const addMilestone = useCallback((projectId: string, item: MilestoneItem) => {
    updateNested<MilestoneItem>(projectId, 'milestones', items => [item, ...items]);
  }, [updateNested]);
  const updateMilestone = useCallback((projectId: string, itemId: string, updates: Partial<MilestoneItem>) => {
    updateNested<MilestoneItem>(projectId, 'milestones', items => items.map(i => (i.id === itemId ? { ...i, ...updates } : i)));
  }, [updateNested]);
  const deleteMilestone = useCallback((projectId: string, itemId: string) => {
    updateNested<MilestoneItem>(projectId, 'milestones', items => items.filter(i => i.id !== itemId));
  }, [updateNested]);

  // Updates
  const addUpdateLog = useCallback((projectId: string, item: UpdateLogItem) => {
    updateNested<UpdateLogItem>(projectId, 'updates', items => [item, ...items]);
  }, [updateNested]);
  const updateUpdateLog = useCallback((projectId: string, itemId: string, updates: Partial<UpdateLogItem>) => {
    updateNested<UpdateLogItem>(projectId, 'updates', items => items.map(i => (i.id === itemId ? { ...i, ...updates } : i)));
  }, [updateNested]);
  const deleteUpdateLog = useCallback((projectId: string, itemId: string) => {
    updateNested<UpdateLogItem>(projectId, 'updates', items => items.filter(i => i.id !== itemId));
  }, [updateNested]);

  // Risks
  const addRisk = useCallback((projectId: string, item: RiskItem) => {
    updateNested<RiskItem>(projectId, 'risks', items => [item, ...items]);
  }, [updateNested]);
  const updateRisk = useCallback((projectId: string, itemId: string, updates: Partial<RiskItem>) => {
    updateNested<RiskItem>(projectId, 'risks', items => items.map(i => (i.id === itemId ? { ...i, ...updates } : i)));
  }, [updateNested]);
  const deleteRisk = useCallback((projectId: string, itemId: string) => {
    updateNested<RiskItem>(projectId, 'risks', items => items.filter(i => i.id !== itemId));
  }, [updateNested]);

  // Files
  const addFile = useCallback((projectId: string, item: AttachmentItem) => {
    updateNested<AttachmentItem>(projectId, 'files', items => [item, ...items]);
  }, [updateNested]);
  const deleteFile = useCallback((projectId: string, itemId: string) => {
    updateNested<AttachmentItem>(projectId, 'files', items => items.filter(i => i.id !== itemId));
  }, [updateNested]);

  const value = useMemo(() => ({
    projects,
    getProjectById,
    addProject,
    updateProject,
    deleteProject,
    addTask,
    updateTask,
    deleteTask,
    addMilestone,
    updateMilestone,
    deleteMilestone,
    addUpdateLog,
    updateUpdateLog,
    deleteUpdateLog,
    addRisk,
    updateRisk,
    deleteRisk,
    addFile,
    deleteFile,
    generateId,
  }), [projects, getProjectById, addProject, updateProject, deleteProject, addTask, updateTask, deleteTask, addMilestone, updateMilestone, deleteMilestone, addUpdateLog, updateUpdateLog, deleteUpdateLog, addRisk, updateRisk, deleteRisk, addFile, deleteFile, generateId]);

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
};

export const useProjects = (): ProjectsContextValue => {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects must be used within a ProjectsProvider');
  return ctx;
};



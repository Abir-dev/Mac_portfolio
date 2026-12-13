import { WindowControls } from '#components';
import WindowWrapper from '#hoc/WindowWrapper';
import withAdminAuth from '#hoc/withAdminAuth';
import { authApi, healthApi, projectApi } from '#services/api';
import useAuthStore from '#store/auth';
import useLocationStore from '#store/location';
import useRouterStore from '#store/router';
import clsx from 'clsx';
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  FolderPlus,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';

const FINDER_POSITION_PRESETS = [
  { label: 'Top Left', value: 'top-10 left-5' },
  { label: 'Top Right', value: 'top-10 left-80' },
  { label: 'Bottom Left', value: 'top-52 left-10' },
  { label: 'Bottom Center', value: 'top-52 right-80' },
  { label: 'Middle Right', value: 'top-28 right-16' },
];

const DESKTOP_POSITION_PRESETS = [
  { label: 'Row 1 Left', value: 'top-[5vh] left-5' },
  { label: 'Row 2 Left', value: 'top-[20vh] left-7' },
  { label: 'Row 3 Left', value: 'top-[33vh] left-7' },
  { label: 'Row 4 Left', value: 'top-[47vh] left-7' },
  { label: 'Row 1 Col 2', value: 'top-[5vh] left-44' },
];

const IMAGE_PRESETS = [
  { label: 'Project 1', value: '/images/project-1.png' },
  { label: 'Project 2', value: '/images/project-2.png' },
  { label: 'Project 3', value: '/images/project-3.png' },
];

const EMPTY_FORM = {
  title: '',
  slug: '',
  summary: '',
  description: '',
  techStack: '',
  liveUrl: '',
  githubUrl: '',
  designUrl: '',
  imageUrl: '/images/project-1.png',
  finderPosition: 'top-10 left-5',
  windowPosition: 'top-[5vh] left-5',
  sortOrder: 0,
  featured: false,
  isPublished: true,
};

const INPUT_CLASS =
  'w-full rounded-lg border border-gray-300 dark:border-white/15 bg-white dark:bg-[#2c2c2e] px-3 py-1.5 text-sm text-gray-900 dark:text-neutral-100 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:border-blue-500 focus:outline-none';

const AdminLogin = ({ healthStatus }) => {
  const { login, isSubmitting, error, clearError } = useAuthStore();
  const { navigate } = useRouterStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
    } catch {
      // Error state is handled by useAuthStore
    }
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="admin" />
        <h2 className="font-bold text-sm text-center flex-1 text-gray-700 dark:text-neutral-200">
          macOS Admin Sign In
        </h2>
      </div>

      <div className="p-7 bg-white dark:bg-[#1c1c1e] space-y-5 w-[min(92vw,27rem)] select-text">
        <div className="flex flex-col items-center text-center gap-2.5">
          <img
            src="/images/abir.jpg"
            alt="Admin Avatar"
            className="size-16 rounded-full object-cover ring-4 ring-gray-100 dark:ring-white/10 shadow-sm"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-neutral-100">
              Portfolio Admin
            </h3>
            <p className="text-xs text-gray-500 dark:text-neutral-400 mt-0.5">
              Authenticate via Express + JWT to manage Neon PostgreSQL projects.
            </p>
          </div>
          {healthStatus && (
            <span
              className={clsx(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium',
                healthStatus.status === 'ok' &&
                  'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
                healthStatus.status === 'checking' &&
                  'bg-amber-50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
                healthStatus.status === 'error' &&
                  'bg-red-50 text-red-700 dark:bg-red-500/20 dark:text-red-300'
              )}
            >
              <span
                className={clsx(
                  'size-1.5 rounded-full',
                  healthStatus.status === 'ok' && 'bg-emerald-500',
                  healthStatus.status === 'checking' && 'bg-amber-500',
                  healthStatus.status === 'error' && 'bg-red-500'
                )}
              />
              {healthStatus.message}
            </span>
          )}
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/15 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-1">
            <label
              className="block text-xs font-medium text-gray-700 dark:text-neutral-300"
              htmlFor="admin-email"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                if (error) clearError();
                setEmail(e.target.value);
              }}
              placeholder="admin@abirportfolio.com"
              className={`${INPUT_CLASS} py-2 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-500/20`}
            />
          </div>

          <div className="space-y-1">
            <label
              className="block text-xs font-medium text-gray-700 dark:text-neutral-300"
              htmlFor="admin-password"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => {
                if (error) clearError();
                setPassword(e.target.value);
              }}
              placeholder="Enter admin password"
              className={`${INPUT_CLASS} py-2 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-500/20`}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Authenticating...
              </>
            ) : (
              'Unlock Admin Console'
            )}
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-1.5 text-xs text-gray-500 dark:text-neutral-400 hover:text-gray-800 dark:hover:text-neutral-200 cursor-pointer pt-1"
        >
          <ArrowLeft className="size-3.5" />
          Return to Portfolio Desktop
        </button>
      </div>
    </>
  );
};

const AdminDashboard = ({ user, onLogout, onRefreshHealth }) => {
  const { fetchProjects: refreshPortfolioProjects } = useLocationStore();

  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [isSaving, setIsSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [feedback, setFeedback] = useState({ type: null, message: '' });
  const [lastApiCall, setLastApiCall] = useState('Ready');

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const [apiTesterOutput, setApiTesterOutput] = useState(null);
  const [isTestingEndpoint, setIsTestingEndpoint] = useState(false);

  const loadAdminProjects = async () => {
    setIsLoadingList(true);
    try {
      const res = await projectApi.getAdminProjects();
      setProjects(res.data || []);
      setLastApiCall(`GET /api/projects/admin • 200 OK (${res.data?.length ?? 0} projects)`);
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Failed to load projects.' });
      setLastApiCall(`GET /api/projects/admin • Error: ${error.message}`);
    } finally {
      setIsLoadingList(false);
    }
  };

  useEffect(() => {
    loadAdminProjects();
  }, []);

  const stats = useMemo(() => {
    const published = projects.filter((p) => p.isPublished).length;
    const featured = projects.filter((p) => p.featured).length;
    return {
      total: projects.length,
      published,
      drafts: projects.length - published,
      featured,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (statusFilter === 'published' && !project.isPublished) return false;
      if (statusFilter === 'drafts' && project.isPublished) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        project.title.toLowerCase().includes(q) ||
        (project.summary || '').toLowerCase().includes(q) ||
        (project.techStack || []).some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [projects, searchQuery, statusFilter]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const startCreateProject = () => {
    resetForm();
    setFeedback({ type: null, message: '' });
    setActiveTab('editor');
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setFeedback({ type: null, message: '' });
    setForm({
      title: project.title || '',
      slug: project.slug || '',
      summary: project.summary || '',
      description: Array.isArray(project.description) ? project.description.join('\n') : '',
      techStack: Array.isArray(project.techStack) ? project.techStack.join(', ') : '',
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      designUrl: project.designUrl || '',
      imageUrl: project.imageUrl || '',
      finderPosition: project.finderPosition || 'top-10 left-5',
      windowPosition: project.windowPosition || 'top-[5vh] left-5',
      sortOrder: project.sortOrder ?? 0,
      featured: Boolean(project.featured),
      isPublished: project.isPublished !== false,
    });
    setActiveTab('editor');
  };

  const handleQuickToggle = async (project, field) => {
    setFeedback({ type: null, message: '' });
    const nextValue = !project[field];
    try {
      await projectApi.updateProject(project.id, { [field]: nextValue });
      setLastApiCall(`PATCH /api/projects/${project.id} • 200 OK`);
      await Promise.all([loadAdminProjects(), refreshPortfolioProjects()]);
      setFeedback({
        type: 'success',
        message: `Updated "${project.title}" (${field}: ${String(nextValue)}).`,
      });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Quick update failed.' });
      setLastApiCall(`PATCH /api/projects/${project.id} • Error`);
    }
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}" from Neon DB?`)) return;
    setFeedback({ type: null, message: '' });
    try {
      await projectApi.deleteProject(project.id);
      if (editingId === project.id) resetForm();
      setLastApiCall(`DELETE /api/projects/${project.id} • 200 OK`);
      await Promise.all([loadAdminProjects(), refreshPortfolioProjects()]);
      setFeedback({ type: 'success', message: `Deleted "${project.title}".` });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Failed to delete project.' });
      setLastApiCall(`DELETE /api/projects/${project.id} • Error`);
    }
  };

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback({ type: null, message: '' });

    const payload = {
      title: form.title.trim(),
      ...(form.slug.trim() ? { slug: form.slug.trim().toLowerCase() } : {}),
      summary: form.summary.trim() || null,
      description: form.description
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      techStack: form.techStack
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      liveUrl: form.liveUrl.trim() || null,
      githubUrl: form.githubUrl.trim() || null,
      designUrl: form.designUrl.trim() || null,
      imageUrl: form.imageUrl.trim() || null,
      finderPosition: form.finderPosition,
      windowPosition: form.windowPosition,
      sortOrder: Number(form.sortOrder) || 0,
      featured: form.featured,
      isPublished: form.isPublished,
    };

    try {
      if (editingId) {
        await projectApi.updateProject(editingId, payload);
        setLastApiCall(`PATCH /api/projects/${editingId} • 200 OK`);
        setFeedback({ type: 'success', message: `Updated "${payload.title}" in Neon DB.` });
      } else {
        await projectApi.createProject(payload);
        setLastApiCall('POST /api/projects • 201 Created');
        setFeedback({ type: 'success', message: `Created "${payload.title}" in Neon DB!` });
      }
      resetForm();
      await Promise.all([loadAdminProjects(), refreshPortfolioProjects()]);
      setActiveTab('projects');
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Failed to save project.' });
      setLastApiCall(
        `${editingId ? 'PATCH' : 'POST'} /api/projects • Error: ${error.message}`
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: null, message: '' });
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setFeedback({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      await authApi.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setLastApiCall('PATCH /api/auth/password • 200 OK');
      setFeedback({ type: 'success', message: 'Admin password updated successfully.' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Failed to update password.' });
      setLastApiCall(`PATCH /api/auth/password • Error: ${error.message}`);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const runApiTest = async (label, fn) => {
    setIsTestingEndpoint(true);
    const started = performance.now();
    try {
      const response = await fn();
      const duration = Math.round(performance.now() - started);
      setApiTesterOutput({
        label,
        ok: true,
        durationMs: duration,
        payload: response,
      });
      setLastApiCall(`${label} • OK (${duration}ms)`);
      if (label === 'GET /api/health' && onRefreshHealth) {
        onRefreshHealth();
      }
    } catch (error) {
      const duration = Math.round(performance.now() - started);
      setApiTesterOutput({
        label,
        ok: false,
        durationMs: duration,
        payload: { success: false, message: error.message, details: error.details || null },
      });
      setLastApiCall(`${label} • Failed (${error.message})`);
    } finally {
      setIsTestingEndpoint(false);
    }
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="admin" />
        <h2 className="font-bold text-sm text-gray-700 dark:text-neutral-200">
          System Settings — Portfolio Admin
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-neutral-400 hidden sm:inline">
            {user?.email}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-gray-600 dark:text-neutral-300 hover:bg-gray-200 dark:hover:bg-white/10 cursor-pointer"
            title="Sign out"
          >
            <LogOut className="size-3.5" />
            Logout
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1c1c1e] text-gray-900 dark:text-neutral-100 flex flex-col w-[min(94vw,62rem)] h-[76vh] overflow-hidden select-text">
        <div className="flex flex-1 min-h-0 flex-col md:flex-row">
          <aside className="md:w-56 shrink-0 bg-gray-50 dark:bg-[#252528] border-b md:border-b-0 md:border-r border-gray-200 dark:border-white/10 p-4 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 px-1">
                <img
                  src="/images/abir.jpg"
                  alt={user?.name || 'Admin'}
                  className="size-9 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-900 dark:text-neutral-100 truncate">
                    {user?.name || 'Admin'}
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-neutral-400 truncate">
                    {user?.email}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-neutral-400 px-2 mb-1.5">
                  Console
                </p>
                <ul className="space-y-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className={clsx(
                        'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                        activeTab === 'projects'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                          : 'text-gray-700 dark:text-neutral-300 hover:bg-gray-200/70 dark:hover:bg-white/10'
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <FolderKanban className="size-4" />
                        Projects
                      </span>
                      <span className="rounded-full bg-white dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700 dark:text-neutral-200">
                        {stats.total}
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={startCreateProject}
                      className={clsx(
                        'w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                        activeTab === 'editor'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                          : 'text-gray-700 dark:text-neutral-300 hover:bg-gray-200/70 dark:hover:bg-white/10'
                      )}
                    >
                      <FolderPlus className="size-4" />
                      {editingId ? 'Edit Project' : 'Add Project'}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setFeedback({ type: null, message: '' });
                        setActiveTab('security');
                      }}
                      className={clsx(
                        'w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                        activeTab === 'security'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                          : 'text-gray-700 dark:text-neutral-300 hover:bg-gray-200/70 dark:hover:bg-white/10'
                      )}
                    >
                      <KeyRound className="size-4" />
                      Security
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setFeedback({ type: null, message: '' });
                        setActiveTab('tester');
                      }}
                      className={clsx(
                        'w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                        activeTab === 'tester'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                          : 'text-gray-700 dark:text-neutral-300 hover:bg-gray-200/70 dark:hover:bg-white/10'
                      )}
                    >
                      <Activity className="size-4" />
                      API Tester
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="hidden md:grid grid-cols-2 gap-2 rounded-xl bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-white/10 p-3 text-center">
              <div>
                <p className="text-base font-bold text-gray-900 dark:text-neutral-100">
                  {stats.published}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-neutral-400">Published</p>
              </div>
              <div>
                <p className="text-base font-bold text-amber-600 dark:text-amber-400">
                  {stats.drafts}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-neutral-400">Drafts</p>
              </div>
              <div>
                <p className="text-base font-bold text-blue-600 dark:text-blue-400">
                  {stats.featured}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-neutral-400">Featured</p>
              </div>
              <div>
                <p className="text-base font-bold text-gray-700 dark:text-neutral-300">
                  {stats.total}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-neutral-400">Total</p>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0 overflow-y-auto p-5 space-y-4">
            {feedback.message && (
              <div
                className={clsx(
                  'flex items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-xs border',
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300'
                    : 'bg-red-50 border-red-200 text-red-700 dark:bg-red-500/15 dark:border-red-500/30 dark:text-red-300'
                )}
              >
                <div className="flex items-center gap-2">
                  {feedback.type === 'success' && <CheckCircle2 className="size-4 shrink-0" />}
                  <span>{feedback.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFeedback({ type: null, message: '' })}
                  className="text-[11px] opacity-70 hover:opacity-100 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-neutral-100">
                      Portfolio Projects
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-neutral-400">
                      Published projects appear live on your macOS Desktop and inside Finder.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={loadAdminProjects}
                      className="flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-neutral-200 hover:bg-gray-50 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <RefreshCw className={clsx('size-3.5', isLoadingList && 'animate-spin')} />
                      Refresh
                    </button>
                    <button
                      type="button"
                      onClick={startCreateProject}
                      className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 cursor-pointer"
                    >
                      <FolderPlus className="size-3.5" />
                      Add Project
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="size-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by title, summary, or tech stack..."
                      className="w-full rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#2c2c2e] pl-8 pr-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 placeholder:text-gray-400 dark:placeholder:text-neutral-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center rounded-lg bg-gray-100 dark:bg-white/10 p-0.5 text-xs">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'published', label: 'Published' },
                      { id: 'drafts', label: 'Drafts' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        className={clsx(
                          'px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors',
                          statusFilter === tab.id
                            ? 'bg-white dark:bg-[#1c1c1e] text-gray-900 dark:text-neutral-100 shadow-xs'
                            : 'text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-200'
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {isLoadingList ? (
                  <div className="flex items-center justify-center py-12 text-gray-400 text-xs gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    Loading projects from Neon DB...
                  </div>
                ) : filteredProjects.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-gray-300 dark:border-white/15 p-8 text-center space-y-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-neutral-200">
                      No matching projects found
                    </p>
                    <p className="text-xs text-gray-500 dark:text-neutral-400">
                      Create a new project or adjust your search/filter.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {filteredProjects.map((project) => (
                      <div
                        key={project.id}
                        className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#252528] p-3.5 hover:border-gray-300 dark:hover:border-white/20 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <img
                            src={project.imageUrl || '/images/folder.png'}
                            alt={project.title}
                            className="size-12 rounded-lg object-cover bg-gray-100 dark:bg-neutral-800 border border-gray-200 dark:border-white/10 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-neutral-100 truncate">
                                {project.title}
                              </h4>
                              <span
                                className={clsx(
                                  'text-[10px] px-1.5 py-0.5 rounded font-medium',
                                  project.isPublished
                                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                                    : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                                )}
                              >
                                {project.isPublished ? 'Published' : 'Draft'}
                              </span>
                              {project.featured && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 inline-flex items-center gap-0.5">
                                  <Sparkles className="size-2.5" />
                                  Featured
                                </span>
                              )}
                            </div>
                            {project.summary && (
                              <p className="text-xs text-gray-600 dark:text-neutral-400 line-clamp-1 mt-0.5">
                                {project.summary}
                              </p>
                            )}
                            {project.techStack?.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {project.techStack.slice(0, 5).map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded bg-gray-100 dark:bg-white/10 px-1.5 py-0.5 text-[10px] text-gray-600 dark:text-neutral-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 dark:text-neutral-400"
                              title="Open Live URL"
                            >
                              <ExternalLink className="size-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleQuickToggle(project, 'featured')}
                            className={clsx(
                              'p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer',
                              project.featured
                                ? 'text-amber-500'
                                : 'text-gray-400 dark:text-neutral-500'
                            )}
                            title={project.featured ? 'Unfeature' : 'Mark as Featured'}
                          >
                            <Star className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickToggle(project, 'isPublished')}
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-neutral-300 cursor-pointer"
                            title={project.isPublished ? 'Move to Draft' : 'Publish'}
                          >
                            {project.isPublished ? (
                              <Eye className="size-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <EyeOff className="size-4 text-amber-600 dark:text-amber-400" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEdit(project)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 cursor-pointer"
                            title="Edit Project"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(project)}
                            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/20 text-red-600 dark:text-red-400 cursor-pointer"
                            title="Delete Project"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'editor' && (
              <form onSubmit={handleSubmitProject} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-neutral-100">
                      {editingId ? 'Edit Project' : 'Create New Project'}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-neutral-400">
                      Saved directly to Neon PostgreSQL via{' '}
                      <code>
                        {editingId ? `PATCH /api/projects/${editingId}` : 'POST /api/projects'}
                      </code>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setActiveTab('projects');
                    }}
                    className="text-xs text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-neutral-200 cursor-pointer"
                  >
                    Back to list
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. CloudVault Storage"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Slug (optional, auto-generated)
                    </label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => setForm({ ...form, slug: e.target.value })}
                      placeholder="cloudvault-storage"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Short Summary
                    </label>
                    <input
                      type="text"
                      value={form.summary}
                      onChange={(e) => setForm({ ...form, summary: e.target.value })}
                      placeholder="Brief subtitle displayed in the Text viewer"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Description Paragraphs (one paragraph per line)
                    </label>
                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Line 1: What problem it solves...&#10;Line 2: Key features & tech stack..."
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Tech Stack (comma separated)
                    </label>
                    <input
                      type="text"
                      value={form.techStack}
                      onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                      placeholder="React, Node.js, Express, Prisma, Neon"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Live URL
                    </label>
                    <input
                      type="text"
                      value={form.liveUrl}
                      onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                      placeholder="https://myproject.vercel.app"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      GitHub URL
                    </label>
                    <input
                      type="text"
                      value={form.githubUrl}
                      onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                      placeholder="https://github.com/Abir-dev/repo"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Preview Image URL
                    </label>
                    <input
                      type="text"
                      value={form.imageUrl}
                      onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                      placeholder="/images/project-1.png or https://..."
                      className={INPUT_CLASS}
                    />
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {IMAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => setForm({ ...form, imageUrl: preset.value })}
                          className="rounded bg-gray-100 dark:bg-white/10 px-2 py-0.5 text-[11px] text-gray-600 dark:text-neutral-300 hover:bg-gray-200 dark:hover:bg-white/20 cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Figma / Design URL
                    </label>
                    <input
                      type="text"
                      value={form.designUrl}
                      onChange={(e) => setForm({ ...form, designUrl: e.target.value })}
                      placeholder="https://figma.com/file/..."
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Desktop Folder Position
                    </label>
                    <select
                      value={form.windowPosition}
                      onChange={(e) => setForm({ ...form, windowPosition: e.target.value })}
                      className={INPUT_CLASS}
                    >
                      {DESKTOP_POSITION_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Finder Grid Position
                    </label>
                    <select
                      value={form.finderPosition}
                      onChange={(e) => setForm({ ...form, finderPosition: e.target.value })}
                      className={INPUT_CLASS}
                    >
                      {FINDER_POSITION_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-100 dark:border-white/10">
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-xs text-gray-700 dark:text-neutral-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isPublished}
                        onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                        className="rounded border-gray-300 dark:border-white/20"
                      />
                      Published
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-gray-700 dark:text-neutral-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                        className="rounded border-gray-300 dark:border-white/20"
                      />
                      Featured
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-gray-700 dark:text-neutral-300">
                      Order:
                      <input
                        type="number"
                        min={0}
                        value={form.sortOrder}
                        onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                        className="w-16 rounded border border-gray-300 dark:border-white/15 bg-white dark:bg-[#2c2c2e] px-2 py-0.5 text-xs text-gray-900 dark:text-neutral-100"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer transition-colors"
                  >
                    {isSaving && <Loader2 className="size-4 animate-spin" />}
                    {editingId ? 'Save Changes' : 'Create Project'}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'security' && (
              <form onSubmit={handlePasswordSubmit} className="max-w-md space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-neutral-100">
                    Account &amp; Security
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-neutral-400">
                    Update your Neon DB admin password via <code>PATCH /api/auth/password</code>.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                    New Password (min 8 chars)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-gray-700 dark:text-neutral-300">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                >
                  {isUpdatingPassword && <Loader2 className="size-4 animate-spin" />}
                  Update Password
                </button>
              </form>
            )}

            {activeTab === 'tester' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-neutral-100">
                    REST API Inspector
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-neutral-400">
                    Run live requests against your Express + Prisma + Neon backend and inspect the
                    JSON payload.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={isTestingEndpoint}
                    onClick={() => runApiTest('GET /api/health', () => healthApi.check())}
                    className="rounded-lg border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-neutral-200 hover:bg-gray-100 dark:hover:bg-white/15 cursor-pointer"
                  >
                    GET /api/health
                  </button>
                  <button
                    type="button"
                    disabled={isTestingEndpoint}
                    onClick={() => runApiTest('GET /api/auth/me', () => authApi.me())}
                    className="rounded-lg border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-neutral-200 hover:bg-gray-100 dark:hover:bg-white/15 cursor-pointer"
                  >
                    GET /api/auth/me
                  </button>
                  <button
                    type="button"
                    disabled={isTestingEndpoint}
                    onClick={() =>
                      runApiTest('GET /api/projects', () => projectApi.getPublicProjects())
                    }
                    className="rounded-lg border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-neutral-200 hover:bg-gray-100 dark:hover:bg-white/15 cursor-pointer"
                  >
                    GET /api/projects
                  </button>
                  <button
                    type="button"
                    disabled={isTestingEndpoint}
                    onClick={() =>
                      runApiTest('GET /api/projects/admin', () => projectApi.getAdminProjects())
                    }
                    className="rounded-lg border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/10 px-3 py-1.5 text-xs font-medium text-gray-800 dark:text-neutral-200 hover:bg-gray-100 dark:hover:bg-white/15 cursor-pointer"
                  >
                    GET /api/projects/admin
                  </button>
                </div>

                {apiTesterOutput ? (
                  <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-950 text-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3.5 py-2 bg-gray-900 border-b border-gray-800 text-xs">
                      <span className="font-mono font-medium">{apiTesterOutput.label}</span>
                      <span
                        className={clsx(
                          'px-2 py-0.5 rounded font-medium',
                          apiTesterOutput.ok
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-red-500/20 text-red-300'
                        )}
                      >
                        {apiTesterOutput.ok ? '200 OK' : 'Error'} • {apiTesterOutput.durationMs}ms
                      </span>
                    </div>
                    <pre className="p-3.5 text-xs font-mono overflow-x-auto max-h-72">
                      {JSON.stringify(apiTesterOutput.payload, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-gray-300 dark:border-white/15 p-8 text-center text-xs text-gray-500 dark:text-neutral-400">
                    Click any endpoint button above to test the live Express + Neon DB response.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-[#252528] border-t border-gray-200 dark:border-white/10 px-4 py-1.5 flex items-center justify-between text-[11px] text-gray-500 dark:text-neutral-400">
          <span className="font-mono truncate">{lastApiCall}</span>
          <span>Neon PostgreSQL • Prisma ORM</span>
        </div>
      </div>
    </>
  );
};

const ProtectedAdmin = withAdminAuth(AdminDashboard, AdminLogin);
const AdminWindow = WindowWrapper(ProtectedAdmin, 'admin');

export default AdminWindow;

import React, { useEffect, useState } from 'react';
import { Plus, Film, LogOut, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../Contexts/AuthContext';
import client from '../api/client';
import type { Project } from '../Types';
import KanbanBoard from '../Components/KanbanBoard';
import StateBadge from '../Components/StateBadge';
import NewProjectModal from '../Components/NewProjectModal';
import LanguageSwitcher from '../Components/LanguageSwitcher';

type ViewMode = 'kanban' | 'list';

export default function Dashboard() {
    const { user, logout }          = useAuth();
    const { t }                     = useTranslation();
    const [projects, setProjects]   = useState<Project[]>([]);
    const [loading, setLoading]     = useState(true);
    const [view, setView]           = useState<ViewMode>('kanban');
    const [showNew, setShowNew]     = useState(false);

    async function fetchProjects() {
        try {
            const res = await client.get('/v1/projects');
            setProjects(res.data.data);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { fetchProjects(); }, []);

    return (
        <div className="flex min-h-full flex-col bg-gray-950">
            {/* Top nav */}
            <header className="sticky top-0 z-10 border-b border-gray-800 bg-gray-950/90 backdrop-blur-sm">
                <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-3">
                    {/* Brand */}
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
                            <Film className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-bold tracking-tight text-white">FlowCut</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {/* Language switcher */}
                        <LanguageSwitcher />

                        {/* View toggle */}
                        <div className="flex rounded-lg border border-gray-800 bg-gray-900 p-1">
                            <button
                                onClick={() => setView('kanban')}
                                className={`rounded px-2.5 py-1.5 transition-colors ${view === 'kanban' ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                            >
                                <LayoutGrid className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => setView('list')}
                                className={`rounded px-2.5 py-1.5 transition-colors ${view === 'list' ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                            >
                                <List className="h-4 w-4" />
                            </button>
                        </div>

                        <button
                            onClick={() => setShowNew(true)}
                            className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
                        >
                            <Plus className="h-4 w-4" />
                            {t('New Project')}
                        </button>

                        <div className="flex items-center gap-2 border-l border-gray-800 pl-3">
                            <span className="text-sm text-gray-400">{user?.name}</span>
                            <button
                                onClick={logout}
                                className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
                                title={t('Sign out')}
                            >
                                <LogOut className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="flex-1 overflow-auto px-6 py-6">
                <div className="mx-auto max-w-screen-2xl">
                    {/* Stats bar */}
                    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <StatCard label={t('Total Projects')} value={projects.length} />
                        <StatCard label={t('In Progress')} value={projects.filter(p => p.state !== 'DRAFT' && p.state !== 'PUBLISHED').length} />
                        <StatCard label={t('Claimed')} value={projects.filter(p => p.is_claimed).length} />
                        <StatCard label={t('Published')} value={projects.filter(p => p.state === 'PUBLISHED').length} />
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center py-24 text-gray-600">{t('Loading projects…')}</div>
                    ) : projects.length === 0 ? (
                        <EmptyState onNew={() => setShowNew(true)} />
                    ) : view === 'kanban' ? (
                        <KanbanBoard projects={projects} />
                    ) : (
                        <ListView projects={projects} />
                    )}
                </div>
            </main>

            {showNew && (
                <NewProjectModal
                    onClose={() => setShowNew(false)}
                    onCreate={() => { setShowNew(false); fetchProjects(); }}
                />
            )}
        </div>
    );
}

function StatCard({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-xl border border-gray-800 bg-gray-900 px-4 py-3">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="mt-0.5 text-2xl font-bold text-gray-100">{value}</p>
        </div>
    );
}

function ListView({ projects }: { projects: Project[] }) {
    const { t } = useTranslation();
    return (
        <div className="overflow-hidden rounded-xl border border-gray-800">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-gray-800 bg-gray-900 text-left text-xs text-gray-500">
                        <th className="px-4 py-3 font-medium">{t('Project ID')}</th>
                        <th className="px-4 py-3 font-medium">{t('Title')}</th>
                        <th className="px-4 py-3 font-medium">{t('State')}</th>
                        <th className="px-4 py-3 font-medium">{t('Claimed By')}</th>
                        <th className="px-4 py-3 font-medium">{t('Updated')}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 bg-gray-950">
                    {projects.map((p) => (
                        <tr key={p.id} className="transition-colors hover:bg-gray-900">
                            <td className="px-4 py-3 font-mono text-xs text-gray-400">{p.project_id}</td>
                            <td className="px-4 py-3">
                                <Link to={`/projects/${p.id}`} className="font-medium text-gray-100 hover:text-violet-400">
                                    {p.title}
                                </Link>
                            </td>
                            <td className="px-4 py-3"><StateBadge state={p.state} /></td>
                            <td className="px-4 py-3 text-gray-400">{p.claimed_by?.name ?? '—'}</td>
                            <td className="px-4 py-3 text-gray-500">{new Date(p.updated_at).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function EmptyState({ onNew }: { onNew: () => void }) {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-800 py-20 text-center">
            <Film className="mb-4 h-12 w-12 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-300">{t('No projects yet')}</h3>
            <p className="mt-1 text-sm text-gray-500">{t('Create your first video production project to get started.')}</p>
            <button
                onClick={onNew}
                className="mt-5 flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
            >
                <Plus className="h-4 w-4" />
                {t('New Project')}
            </button>
        </div>
    );
}

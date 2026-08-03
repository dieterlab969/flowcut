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
        <div className="flex min-h-full flex-col" style={{ background: '#000A5B' }}>

            {/* ── Header ─────────────────────────────────────────────────── */}
            <header
                className="sticky top-0 z-10 backdrop-blur-md"
                style={{
                    background: 'rgba(0,10,91,.92)',
                    borderBottom: '1px solid rgba(255,255,255,.08)',
                }}
            >
                <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-3">

                    {/* Brand */}
                    <div className="flex items-center gap-2.5">
                        <div
                            className="flex h-8 w-8 items-center justify-center rounded-lg"
                            style={{ background: '#4A7CD2' }}
                        >
                            <Film className="h-4 w-4 text-white" />
                        </div>
                        <span
                            className="text-lg font-bold tracking-tight text-white"
                            style={{ fontFamily: "'Urbanist', sans-serif" }}
                        >
                            FlowCut
                        </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <LanguageSwitcher />

                        {/* View toggle */}
                        <div
                            className="flex rounded-lg p-1"
                            style={{
                                background: '#071630',
                                border: '1px solid rgba(255,255,255,.08)',
                            }}
                        >
                            <button
                                onClick={() => setView('kanban')}
                                className="rounded px-2.5 py-1.5 transition-colors"
                                style={{
                                    background: view === 'kanban' ? 'rgba(74,124,210,.25)' : 'transparent',
                                    color:      view === 'kanban' ? '#4A7CD2' : 'rgba(255,255,255,.4)',
                                }}
                                title={t('Kanban view')}
                            >
                                <LayoutGrid className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => setView('list')}
                                className="rounded px-2.5 py-1.5 transition-colors"
                                style={{
                                    background: view === 'list' ? 'rgba(74,124,210,.25)' : 'transparent',
                                    color:      view === 'list' ? '#4A7CD2' : 'rgba(255,255,255,.4)',
                                }}
                                title={t('List view')}
                            >
                                <List className="h-4 w-4" />
                            </button>
                        </div>

                        <button
                            onClick={() => setShowNew(true)}
                            className="fc-btn-primary"
                        >
                            <Plus className="h-4 w-4" />
                            {t('New Project')}
                        </button>

                        <div
                            className="flex items-center gap-2 pl-3"
                            style={{ borderLeft: '1px solid rgba(255,255,255,.1)' }}
                        >
                            <span className="text-sm" style={{ color: 'rgba(255,255,255,.5)' }}>
                                {user?.name}
                            </span>
                            <button
                                onClick={logout}
                                className="rounded-lg p-1.5 transition-colors hover:bg-white/5"
                                style={{ color: 'rgba(255,255,255,.35)' }}
                                title={t('Sign out')}
                            >
                                <LogOut className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* ── Main ───────────────────────────────────────────────────── */}
            <main className="flex-1 overflow-auto px-6 py-8">
                <div className="mx-auto max-w-screen-2xl">

                    {/* Page heading */}
                    <div className="mb-8">
                        <span className="fc-subtitle">{t('Production Pipeline')}</span>
                        <h2
                            className="text-2xl font-bold text-white"
                            style={{ fontFamily: "'Urbanist', sans-serif" }}
                        >
                            {t('Projects')}
                        </h2>
                    </div>

                    {/* Stats strip */}
                    <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                        <StatCard
                            label={t('Total Projects')}
                            value={projects.length}
                        />
                        <StatCard
                            label={t('In Progress')}
                            value={projects.filter(p => p.state !== 'DRAFT' && p.state !== 'PUBLISHED').length}
                            accent
                        />
                        <StatCard
                            label={t('Claimed')}
                            value={projects.filter(p => p.is_claimed).length}
                            secondary
                        />
                        <StatCard
                            label={t('Published')}
                            value={projects.filter(p => p.state === 'PUBLISHED').length}
                            success
                        />
                    </div>

                    {/* Content */}
                    {loading ? (
                        <div
                            className="flex items-center justify-center py-24 text-sm"
                            style={{ color: 'rgba(255,255,255,.35)' }}
                        >
                            {t('Loading projects…')}
                        </div>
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

/* ── Sub-components ──────────────────────────────────────────────────────── */

interface StatCardProps {
    label: string;
    value: number;
    accent?:   boolean;
    secondary?: boolean;
    success?:  boolean;
}

function StatCard({ label, value, accent, secondary, success }: StatCardProps) {
    const valueColor = success  ? '#22c55e'
                     : secondary ? '#EAA638'
                     : accent    ? '#4A7CD2'
                     : 'rgba(255,255,255,.9)';
    return (
        <div
            className="rounded-[20px] px-6 py-5 transition-colors"
            style={{
                background: '#071630',
                border: '1px solid rgba(255,255,255,.08)',
            }}
        >
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,.35)' }}>
                {label}
            </p>
            <p
                className="mt-2 text-3xl font-bold"
                style={{ fontFamily: "'Urbanist', sans-serif", color: valueColor }}
            >
                {value}
            </p>
        </div>
    );
}

function ListView({ projects }: { projects: Project[] }) {
    const { t } = useTranslation();
    return (
        <div
            className="overflow-hidden rounded-[20px]"
            style={{ border: '1px solid rgba(255,255,255,.08)' }}
        >
            <table className="w-full text-sm">
                <thead>
                    <tr style={{ background: '#071630', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                        {[t('Project ID'), t('Title'), t('State'), t('Claimed By'), t('Updated')].map((h) => (
                            <th
                                key={h}
                                className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-widest"
                                style={{ color: 'rgba(255,255,255,.35)' }}
                            >
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody style={{ background: '#000A5B' }}>
                    {projects.map((p) => (
                        <tr
                            key={p.id}
                            className="transition-colors hover:bg-white/5"
                            style={{ borderBottom: '1px solid rgba(255,255,255,.05)' }}
                        >
                            <td className="px-5 py-3 font-mono text-xs" style={{ color: 'rgba(255,255,255,.4)' }}>
                                {p.project_id}
                            </td>
                            <td className="px-5 py-3">
                                <Link
                                    to={`/projects/${p.id}`}
                                    className="font-medium text-white transition-colors hover:text-[#4A7CD2]"
                                >
                                    {p.title}
                                </Link>
                            </td>
                            <td className="px-5 py-3">
                                <StateBadge state={p.state} />
                            </td>
                            <td className="px-5 py-3 text-sm" style={{ color: 'rgba(255,255,255,.5)' }}>
                                {p.claimed_by?.name ?? '—'}
                            </td>
                            <td className="px-5 py-3 text-sm" style={{ color: 'rgba(255,255,255,.35)' }}>
                                {new Date(p.updated_at).toLocaleDateString()}
                            </td>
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
        <div
            className="flex flex-col items-center justify-center rounded-[20px] py-24 text-center"
            style={{ border: '2px dashed rgba(255,255,255,.1)' }}
        >
            <div
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{ background: 'rgba(74,124,210,.1)' }}
            >
                <Film className="h-8 w-8" style={{ color: '#4A7CD2' }} />
            </div>
            <h3
                className="text-lg font-semibold text-white"
                style={{ fontFamily: "'Urbanist', sans-serif" }}
            >
                {t('No projects yet')}
            </h3>
            <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,.5)' }}>
                {t('Create your first video production project to get started.')}
            </p>
            <button
                onClick={onNew}
                className="fc-btn-primary mt-6"
            >
                <Plus className="h-4 w-4" />
                {t('New Project')}
            </button>
        </div>
    );
}

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Lock, Unlock, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import client from '../api/client';
import { useAuth } from '../Contexts/AuthContext';
import type { Project } from '../Types';
import StateBadge from '../Components/StateBadge';
import StateTimeline from '../Components/StateTimeline';
import HandoverCard from '../Components/HandoverCard';
import ShiftModal from '../Components/ShiftModal';
import LanguageSwitcher from '../Components/LanguageSwitcher';

export default function ProjectDetail() {
    const { id }                        = useParams<{ id: string }>();
    const { user }                      = useAuth();
    const { t }                         = useTranslation();
    const [project, setProject]         = useState<Project | null>(null);
    const [loading, setLoading]         = useState(true);
    const [claiming, setClaiming]       = useState(false);
    const [showShift, setShowShift]     = useState(false);
    const [actionError, setActionError] = useState('');

    async function fetchProject() {
        const res = await client.get(`/v1/projects/${id}`);
        setProject(res.data.data);
    }

    useEffect(() => {
        fetchProject().finally(() => setLoading(false));
    }, [id]);

    async function handleClaim() {
        if (!project) return;
        setActionError('');
        setClaiming(true);
        try {
            await client.post(`/v1/projects/${project.id}/claim`);
            await fetchProject();
        } catch (err: any) {
            setActionError(err?.response?.data?.message ?? t('Could not claim project.'));
        } finally {
            setClaiming(false);
        }
    }

    async function handleShiftSubmit(payload: any) {
        await client.post(`/v1/projects/${project!.id}/shift-submit`, payload);
        await fetchProject();
    }

    if (loading) {
        return (
            <div className="flex min-h-full items-center justify-center bg-gray-950 text-gray-500">
                {t('Loading…')}
            </div>
        );
    }

    if (!project) {
        return (
            <div className="flex min-h-full items-center justify-center bg-gray-950 text-gray-500">
                {t('Project not found.')}
            </div>
        );
    }

    const isMyClaim      = project.claimed_by?.id === user?.id;
    const isTerminal     = project.state === 'PUBLISHED';
    const canClaim       = !project.is_claimed && !isTerminal;
    const canSubmitShift = isMyClaim && !isTerminal;

    return (
        <div className="min-h-full bg-gray-950">
            {/* Header */}
            <header className="sticky top-0 z-10 border-b border-gray-800 bg-gray-950/90 backdrop-blur-sm">
                <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
                    <div className="flex items-center gap-4">
                        <Link
                            to="/"
                            className="flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-300"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            {t('Dashboard')}
                        </Link>
                        <span className="text-gray-700">/</span>
                        <span className="font-mono text-sm text-gray-400">{project.project_id}</span>
                    </div>
                    <LanguageSwitcher />
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-8">
                {/* Title row */}
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-100">{project.title}</h1>
                        {project.description && (
                            <p className="mt-1 text-sm text-gray-500">{project.description}</p>
                        )}
                        <div className="mt-2 flex items-center gap-2">
                            <StateBadge state={project.state} />
                            {project.is_claimed && (
                                <span className="flex items-center gap-1 text-xs text-amber-400">
                                    <Lock className="h-3 w-3" />
                                    {isMyClaim
                                        ? t('Claimed by you')
                                        : t('Claimed by {{name}}', { name: project.claimed_by?.name })}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Shift actions */}
                    <div className="flex flex-col items-end gap-2">
                        {actionError && (
                            <p className="text-xs text-red-400">{actionError}</p>
                        )}
                        {canClaim && (
                            <button
                                onClick={handleClaim}
                                disabled={claiming}
                                className="flex items-center gap-1.5 rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-gray-500 hover:text-white disabled:opacity-50"
                            >
                                <Unlock className="h-4 w-4" />
                                {claiming ? t('Claiming…') : t('Claim Shift')}
                            </button>
                        )}
                        {canSubmitShift && (
                            <button
                                onClick={() => setShowShift(true)}
                                className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
                            >
                                <Send className="h-4 w-4" />
                                {t('Submit Shift')}
                            </button>
                        )}
                        {isTerminal && (
                            <span className="rounded-lg bg-emerald-900/30 px-3 py-2 text-sm font-medium text-emerald-400">
                                {t('✓ Published')}
                            </span>
                        )}
                    </div>
                </div>

                {/* Pipeline timeline */}
                <section className="mb-8 rounded-xl border border-gray-800 bg-gray-900 p-5">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">{t('Pipeline')}</h2>
                    <StateTimeline currentState={project.state} />
                </section>

                {/* Latest context */}
                {project.latest_context && (
                    <section className="mb-8">
                        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                            {t('Latest Handover Context')}
                        </h2>
                        <div className="rounded-xl border border-violet-800/30 bg-violet-900/5 p-4">
                            <div className="mb-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Work Done')}</p>
                                <p className="mt-1 text-sm text-gray-200">{project.latest_context.work_done}</p>
                            </div>
                            {project.latest_context.notes_for_next && (
                                <div className="mt-3 rounded-lg border border-amber-800/30 bg-amber-900/10 p-3">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-500">
                                        {t('Notes for Next Shift')}
                                    </p>
                                    <p className="mt-1 text-sm text-amber-200">{project.latest_context.notes_for_next}</p>
                                </div>
                            )}
                            {project.latest_context.output_url && (
                                <a
                                    href={project.latest_context.output_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-1 text-xs text-blue-400 underline-offset-2 hover:underline"
                                >
                                    {t('View Output →')}
                                </a>
                            )}
                        </div>
                    </section>
                )}

                {/* State history */}
                <section>
                    <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                        {t('Handover Log ({{count}} entries)', { count: project.histories?.length ?? 0 })}
                    </h2>
                    {project.histories && project.histories.length > 0 ? (
                        <div className="flex flex-col gap-3">
                            {project.histories.map((entry) => (
                                <HandoverCard key={entry.id} entry={entry} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-gray-800 py-10 text-center text-sm text-gray-600">
                            {t('No shift history yet.')}
                        </div>
                    )}
                </section>
            </main>

            {showShift && (
                <ShiftModal
                    project={project}
                    onClose={() => setShowShift(false)}
                    onSubmit={handleShiftSubmit}
                />
            )}
        </div>
    );
}

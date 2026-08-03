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
            <div
                className="flex min-h-full items-center justify-center text-sm"
                style={{ background: '#000A5B', color: 'rgba(255,255,255,.35)' }}
            >
                {t('Loading…')}
            </div>
        );
    }

    if (!project) {
        return (
            <div
                className="flex min-h-full items-center justify-center text-sm"
                style={{ background: '#000A5B', color: 'rgba(255,255,255,.35)' }}
            >
                {t('Project not found.')}
            </div>
        );
    }

    const isMyClaim      = project.claimed_by?.id === user?.id;
    const isTerminal     = project.state === 'PUBLISHED';
    const canClaim       = !project.is_claimed && !isTerminal;
    const canSubmitShift = isMyClaim && !isTerminal;

    return (
        <div className="min-h-full" style={{ background: '#000A5B' }}>

            {/* ── Header ─────────────────────────────────────────────────── */}
            <header
                className="sticky top-0 z-10 backdrop-blur-md"
                style={{
                    background: 'rgba(0,10,91,.92)',
                    borderBottom: '1px solid rgba(255,255,255,.08)',
                }}
            >
                <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
                    <div className="flex items-center gap-3">
                        <Link
                            to="/"
                            className="flex items-center gap-1.5 text-sm transition-colors hover:text-white"
                            style={{ color: 'rgba(255,255,255,.5)' }}
                        >
                            <ArrowLeft className="h-4 w-4" />
                            {t('Dashboard')}
                        </Link>
                        <span style={{ color: 'rgba(255,255,255,.2)' }}>/</span>
                        <span
                            className="font-mono text-sm"
                            style={{ color: '#4A7CD2' }}
                        >
                            {project.project_id}
                        </span>
                    </div>
                    <LanguageSwitcher />
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-10">

                {/* ── Title row ──────────────────────────────────────────── */}
                <div className="mb-10 flex flex-wrap items-start justify-between gap-6">
                    <div>
                        <span className="fc-subtitle">{t('Project Overview')}</span>
                        <h1
                            className="text-3xl font-bold text-white"
                            style={{ fontFamily: "'Urbanist', sans-serif", letterSpacing: '-0.02em' }}
                        >
                            {project.title}
                        </h1>
                        {project.description && (
                            <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,.5)' }}>
                                {project.description}
                            </p>
                        )}
                        <div className="mt-3 flex items-center gap-3">
                            <StateBadge state={project.state} />
                            {project.is_claimed && (
                                <span
                                    className="flex items-center gap-1.5 text-xs font-medium"
                                    style={{ color: '#EAA638' }}
                                >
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
                            <p className="text-xs" style={{ color: '#e7505a' }}>{actionError}</p>
                        )}
                        {canClaim && (
                            <button
                                onClick={handleClaim}
                                disabled={claiming}
                                className="fc-btn-outline"
                            >
                                <Unlock className="h-4 w-4" />
                                {claiming ? t('Claiming…') : t('Claim Shift')}
                            </button>
                        )}
                        {canSubmitShift && (
                            <button
                                onClick={() => setShowShift(true)}
                                className="fc-btn-primary"
                            >
                                <Send className="h-4 w-4" />
                                {t('Submit Shift')}
                            </button>
                        )}
                        {isTerminal && (
                            <span
                                className="rounded-lg px-4 py-2 text-sm font-semibold"
                                style={{
                                    background: 'rgba(34,197,94,.12)',
                                    color: '#22c55e',
                                    border: '1px solid rgba(34,197,94,.25)',
                                }}
                            >
                                {t('✓ Published')}
                            </span>
                        )}
                    </div>
                </div>

                {/* ── Pipeline timeline ───────────────────────────────────── */}
                <section
                    className="mb-8 rounded-[20px] p-6"
                    style={{
                        background: '#071630',
                        border: '1px solid rgba(255,255,255,.08)',
                    }}
                >
                    <span className="fc-subtitle">{t('Pipeline')}</span>
                    <h2
                        className="mb-5 text-base font-semibold text-white"
                        style={{ fontFamily: "'Urbanist', sans-serif" }}
                    >
                        {t('Production Stages')}
                    </h2>
                    <StateTimeline currentState={project.state} />
                </section>

                {/* ── Latest context ──────────────────────────────────────── */}
                {project.latest_context && (
                    <section className="mb-8">
                        <span className="fc-subtitle">{t('Current Handover')}</span>
                        <h2
                            className="mb-4 text-base font-semibold text-white"
                            style={{ fontFamily: "'Urbanist', sans-serif" }}
                        >
                            {t('Latest Handover Context')}
                        </h2>
                        <div
                            className="rounded-[20px] p-6"
                            style={{
                                background: 'rgba(74,124,210,.08)',
                                border: '1px solid rgba(74,124,210,.2)',
                            }}
                        >
                            <div className="mb-4">
                                <p className="fc-subtitle mb-1">{t('Work Done')}</p>
                                <p className="text-sm text-white/80">{project.latest_context.work_done}</p>
                            </div>
                            {project.latest_context.notes_for_next && (
                                <div
                                    className="mb-4 rounded-xl p-4"
                                    style={{
                                        background: 'rgba(234,166,56,.07)',
                                        border: '1px solid rgba(234,166,56,.25)',
                                    }}
                                >
                                    <p className="fc-subtitle mb-1" style={{ color: '#EAA638' }}>
                                        {t('Notes for Next Shift')}
                                    </p>
                                    <p className="text-sm" style={{ color: 'rgba(234,166,56,.9)' }}>
                                        {project.latest_context.notes_for_next}
                                    </p>
                                </div>
                            )}
                            {project.latest_context.output_url && (
                                <a
                                    href={project.latest_context.output_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-80"
                                    style={{ color: '#4A7CD2' }}
                                >
                                    {t('View Output →')}
                                </a>
                            )}
                        </div>
                    </section>
                )}

                {/* ── State history ───────────────────────────────────────── */}
                <section>
                    <span className="fc-subtitle">{t('History')}</span>
                    <h2
                        className="mb-5 text-base font-semibold text-white"
                        style={{ fontFamily: "'Urbanist', sans-serif" }}
                    >
                        {t('Handover Log')}{' '}
                        <span
                            className="ml-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                            style={{ background: 'rgba(74,124,210,.15)', color: '#4A7CD2' }}
                        >
                            {project.histories?.length ?? 0}
                        </span>
                    </h2>
                    {project.histories && project.histories.length > 0 ? (
                        <div className="flex flex-col gap-4">
                            {project.histories.map((entry) => (
                                <HandoverCard key={entry.id} entry={entry} />
                            ))}
                        </div>
                    ) : (
                        <div
                            className="rounded-[20px] py-14 text-center text-sm"
                            style={{
                                border: '2px dashed rgba(255,255,255,.08)',
                                color: 'rgba(255,255,255,.3)',
                            }}
                        >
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

import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Project, ProjectState } from '../Types';
import { STATE_ORDER, STATE_LABELS } from '../Types';
import StateBadge from './StateBadge';

interface Props {
    projects: Project[];
}

/* Left-border accent per state — aligned to DNA palette */
const STATE_BORDER: Record<ProjectState, string> = {
    DRAFT:            'rgba(255,255,255,.2)',
    SCRIPT_READY:     'rgba(74,124,210,.5)',
    GEN_IMAGE_DAY_1:  'rgba(74,124,210,.7)',
    GEN_IMAGE_DAY_2:  '#4A7CD2',
    GEN_IMAGE_DAY_3:  '#4A7CD2',
    EDITING_SUBTITLE: 'rgba(234,166,56,.7)',
    REVIEWING:        '#EAA638',
    PUBLISHED:        '#22c55e',
};

export default function KanbanBoard({ projects }: Props) {
    const { t } = useTranslation();
    const columns = STATE_ORDER.map((state) => ({
        state,
        label:    STATE_LABELS[state],
        projects: projects.filter((p) => p.state === state),
    }));

    return (
        <div className="flex gap-4 overflow-x-auto pb-4">
            {columns.map(({ state, label, projects: cards }) => (
                <div key={state} className="min-w-[240px] w-60 flex-shrink-0">
                    {/* Column header */}
                    <div
                        className="mb-3 flex items-center justify-between rounded-xl px-3 py-2"
                        style={{
                            background: '#071630',
                            borderLeft: `3px solid ${STATE_BORDER[state]}`,
                            border: '1px solid rgba(255,255,255,.06)',
                            borderLeftWidth: '3px',
                            borderLeftColor: STATE_BORDER[state],
                        }}
                    >
                        <span
                            className="text-xs font-semibold uppercase tracking-wider"
                            style={{ color: 'rgba(255,255,255,.6)' }}
                        >
                            {t(label)}
                        </span>
                        <span
                            className="rounded-full px-2 py-0.5 text-xs font-semibold"
                            style={{
                                background: 'rgba(255,255,255,.06)',
                                color: 'rgba(255,255,255,.4)',
                            }}
                        >
                            {cards.length}
                        </span>
                    </div>

                    {/* Cards */}
                    <div className="flex flex-col gap-2">
                        {cards.length === 0 && (
                            <div
                                className="rounded-xl px-3 py-5 text-center text-xs"
                                style={{
                                    border: '1px dashed rgba(255,255,255,.08)',
                                    color: 'rgba(255,255,255,.25)',
                                }}
                            >
                                {t('No projects')}
                            </div>
                        )}
                        {cards.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function ProjectCard({ project }: { project: Project }) {
    const { t } = useTranslation();
    return (
        <Link
            to={`/projects/${project.id}`}
            className="block rounded-xl p-3 transition-all"
            style={{
                background: '#071630',
                border: '1px solid rgba(255,255,255,.07)',
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(74,124,210,.3)';
                (e.currentTarget as HTMLElement).style.background  = '#0a1d42';
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,.07)';
                (e.currentTarget as HTMLElement).style.background  = '#071630';
            }}
        >
            {/* Project ID */}
            <div className="mb-1.5 flex items-center gap-1.5">
                <Film className="h-3 w-3" style={{ color: '#4A7CD2' }} />
                <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,.35)' }}>
                    {project.project_id}
                </span>
            </div>

            {/* Title */}
            <p className="mb-2 text-sm font-medium leading-snug text-white">
                {project.title}
            </p>

            {/* State badge */}
            <StateBadge state={project.state} />

            {/* Claimed indicator */}
            {project.is_claimed && (
                <div
                    className="mt-2 flex items-center gap-1 text-xs font-medium"
                    style={{ color: '#EAA638' }}
                >
                    <Lock className="h-3 w-3" />
                    <span>{project.claimed_by?.name ?? t('Claimed')}</span>
                </div>
            )}

            {/* Latest context snippet */}
            {project.latest_context?.work_done && (
                <p
                    className="mt-2 line-clamp-2 text-xs leading-relaxed"
                    style={{ color: 'rgba(255,255,255,.35)' }}
                >
                    {project.latest_context.work_done}
                </p>
            )}
        </Link>
    );
}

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

const STATE_COLORS: Record<ProjectState, string> = {
    DRAFT:            'border-gray-700',
    SCRIPT_READY:     'border-blue-700',
    GEN_IMAGE_DAY_1:  'border-violet-700',
    GEN_IMAGE_DAY_2:  'border-violet-600',
    GEN_IMAGE_DAY_3:  'border-violet-500',
    EDITING_SUBTITLE: 'border-amber-600',
    REVIEWING:        'border-orange-500',
    PUBLISHED:        'border-emerald-600',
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
                    <div className={`mb-3 flex items-center justify-between rounded-lg border-l-4 bg-gray-900 px-3 py-2 ${STATE_COLORS[state]}`}>
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                            {t(label)}
                        </span>
                        <span className="rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-400">
                            {cards.length}
                        </span>
                    </div>

                    {/* Cards */}
                    <div className="flex flex-col gap-2">
                        {cards.length === 0 && (
                            <div className="rounded-lg border border-dashed border-gray-800 px-3 py-4 text-center text-xs text-gray-600">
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
            className="block rounded-lg border border-gray-800 bg-gray-900 p-3 transition-colors hover:border-gray-600 hover:bg-gray-800"
        >
            {/* Project ID */}
            <div className="mb-1 flex items-center gap-1.5">
                <Film className="h-3 w-3 text-gray-500" />
                <span className="font-mono text-xs text-gray-500">{project.project_id}</span>
            </div>

            {/* Title */}
            <p className="mb-2 text-sm font-medium text-gray-100 leading-snug">
                {project.title}
            </p>

            {/* State badge */}
            <StateBadge state={project.state} />

            {/* Claimed indicator */}
            {project.is_claimed && (
                <div className="mt-2 flex items-center gap-1 text-xs text-amber-400">
                    <Lock className="h-3 w-3" />
                    <span>{project.claimed_by?.name ?? t('Claimed')}</span>
                </div>
            )}

            {/* Latest context snippet */}
            {project.latest_context?.work_done && (
                <p className="mt-2 line-clamp-2 text-xs text-gray-500">
                    {project.latest_context.work_done}
                </p>
            )}
        </Link>
    );
}

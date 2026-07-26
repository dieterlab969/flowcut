import React from 'react';
import { useTranslation } from 'react-i18next';
import type { ProjectState } from '../Types';
import { STATE_LABELS } from '../Types';

interface Props {
    state: ProjectState;
}

const COLOR_MAP: Record<ProjectState, string> = {
    DRAFT:            'bg-gray-800 text-gray-400',
    SCRIPT_READY:     'bg-blue-900/60 text-blue-300',
    GEN_IMAGE_DAY_1:  'bg-violet-900/60 text-violet-300',
    GEN_IMAGE_DAY_2:  'bg-violet-800/60 text-violet-200',
    GEN_IMAGE_DAY_3:  'bg-violet-700/60 text-violet-100',
    EDITING_SUBTITLE: 'bg-amber-900/60 text-amber-300',
    REVIEWING:        'bg-orange-900/60 text-orange-300',
    PUBLISHED:        'bg-emerald-900/60 text-emerald-300',
};

export default function StateBadge({ state }: Props) {
    const { t } = useTranslation();
    return (
        <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${COLOR_MAP[state]}`}>
            {t(STATE_LABELS[state])}
        </span>
    );
}

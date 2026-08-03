import React from 'react';
import { useTranslation } from 'react-i18next';
import type { ProjectState } from '../Types';
import { STATE_LABELS } from '../Types';

interface Props {
    state: ProjectState;
}

/* DNA palette: primary blue family, secondary amber, success green */
const COLOR_MAP: Record<ProjectState, { bg: string; color: string }> = {
    DRAFT:            { bg: 'rgba(255,255,255,.06)',     color: 'rgba(255,255,255,.4)'  },
    SCRIPT_READY:     { bg: 'rgba(74,124,210,.15)',      color: '#4A7CD2'               },
    GEN_IMAGE_DAY_1:  { bg: 'rgba(74,124,210,.18)',      color: '#6b97d9'               },
    GEN_IMAGE_DAY_2:  { bg: 'rgba(74,124,210,.22)',      color: '#7da6e0'               },
    GEN_IMAGE_DAY_3:  { bg: 'rgba(74,124,210,.28)',      color: '#90b5e8'               },
    EDITING_SUBTITLE: { bg: 'rgba(234,166,56,.15)',      color: '#EAA638'               },
    REVIEWING:        { bg: 'rgba(234,166,56,.22)',      color: '#f0b84a'               },
    PUBLISHED:        { bg: 'rgba(34,197,94,.15)',       color: '#22c55e'               },
};

export default function StateBadge({ state }: Props) {
    const { t } = useTranslation();
    const { bg, color } = COLOR_MAP[state];
    return (
        <span
            className="inline-block rounded-md px-2.5 py-0.5 text-xs font-semibold"
            style={{ background: bg, color }}
        >
            {t(STATE_LABELS[state])}
        </span>
    );
}

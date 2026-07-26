import React from 'react';
import { ExternalLink, MessageSquare, Clock, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { StateHistoryEntry } from '../Types';
import { STATE_LABELS } from '../Types';

interface Props {
    entry: StateHistoryEntry;
}

export default function HandoverCard({ entry }: Props) {
    const { t } = useTranslation();
    const { context_payload: ctx } = entry;

    return (
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            {/* Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-gray-300">
                        {t(STATE_LABELS[entry.from_state])}
                    </span>
                    <span className="text-gray-600">→</span>
                    <span className="font-semibold text-gray-100">
                        {t(STATE_LABELS[entry.to_state])}
                    </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {entry.time_spent_minutes} min
                    </span>
                    <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {entry.operator?.name ?? t('Unknown')}
                    </span>
                    <span>{new Date(entry.submitted_at).toLocaleString()}</span>
                </div>
            </div>

            {/* Work done */}
            <div className="mb-3">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {t('Work Done')}
                </p>
                <p className="text-sm text-gray-200">{ctx.work_done}</p>
            </div>

            {/* Notes for next shift */}
            {ctx.notes_for_next && (
                <div className="mb-3 rounded-lg border border-amber-800/40 bg-amber-900/10 p-3">
                    <p className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-amber-500">
                        <MessageSquare className="h-3 w-3" />
                        {t('Notes for Next Shift')}
                    </p>
                    <p className="text-sm text-amber-200">{ctx.notes_for_next}</p>
                </div>
            )}

            {/* Output URL */}
            {ctx.output_url && (
                <a
                    href={ctx.output_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-blue-400 underline-offset-2 hover:underline"
                >
                    <ExternalLink className="h-3 w-3" />
                    {t('View Output')}
                </a>
            )}
        </div>
    );
}

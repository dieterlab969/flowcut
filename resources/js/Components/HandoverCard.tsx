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
        <div
            className="rounded-[20px] p-6 transition-colors"
            style={{
                background: '#071630',
                border: '1px solid rgba(255,255,255,.08)',
            }}
        >
            {/* Header — state transition + meta */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm">
                    <span style={{ color: 'rgba(255,255,255,.5)' }}>
                        {t(STATE_LABELS[entry.from_state])}
                    </span>
                    <span
                        className="text-xs font-bold"
                        style={{ color: '#4A7CD2' }}
                    >
                        →
                    </span>
                    <span className="font-semibold text-white">
                        {t(STATE_LABELS[entry.to_state])}
                    </span>
                </div>
                <div
                    className="flex items-center gap-4 text-xs"
                    style={{ color: 'rgba(255,255,255,.35)' }}
                >
                    <span className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3" />
                        {entry.time_spent_minutes} min
                    </span>
                    <span className="flex items-center gap-1.5">
                        <User className="h-3 w-3" />
                        {entry.operator?.name ?? t('Unknown')}
                    </span>
                    <span>{new Date(entry.submitted_at).toLocaleString()}</span>
                </div>
            </div>

            {/* Work done */}
            <div className="mb-4">
                <p
                    className="fc-subtitle mb-1.5"
                >
                    {t('Work Done')}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,.8)' }}>
                    {ctx.work_done}
                </p>
            </div>

            {/* Notes for next shift */}
            {ctx.notes_for_next && (
                <div
                    className="mb-4 rounded-xl p-4"
                    style={{
                        background: 'rgba(234,166,56,.06)',
                        border: '1px solid rgba(234,166,56,.22)',
                    }}
                >
                    <p
                        className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: '#EAA638' }}
                    >
                        <MessageSquare className="h-3 w-3" />
                        {t('Notes for Next Shift')}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(234,166,56,.85)' }}>
                        {ctx.notes_for_next}
                    </p>
                </div>
            )}

            {/* Output URL */}
            {ctx.output_url && (
                <a
                    href={ctx.output_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-70"
                    style={{ color: '#4A7CD2' }}
                >
                    <ExternalLink className="h-3 w-3" />
                    {t('View Output')}
                </a>
            )}
        </div>
    );
}

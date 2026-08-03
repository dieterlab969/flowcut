import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Project } from '../Types';
import { STATE_LABELS } from '../Types';

interface Props {
    project: Project;
    onClose: () => void;
    onSubmit: (payload: {
        time_spent_minutes: number;
        context_payload: {
            work_done: string;
            output_url: string;
            notes_for_next: string;
        };
    }) => Promise<void>;
}

export default function ShiftModal({ project, onClose, onSubmit }: Props) {
    const { t } = useTranslation();
    const [timeSpent, setTimeSpent]         = useState('');
    const [workDone, setWorkDone]           = useState('');
    const [outputUrl, setOutputUrl]         = useState('');
    const [notesForNext, setNotesForNext]   = useState('');
    const [submitting, setSubmitting]       = useState(false);
    const [error, setError]                 = useState('');

    const nextStateLabel = project.state
        ? (STATE_LABELS as Record<string, string>)[
              Object.keys(STATE_LABELS)[
                  Object.keys(STATE_LABELS).indexOf(project.state) + 1
              ]
          ] ?? '—'
        : '—';

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        if (!timeSpent || !workDone) {
            setError(t('Time spent and work done are required.'));
            return;
        }
        setSubmitting(true);
        try {
            await onSubmit({
                time_spent_minutes: Number(timeSpent),
                context_payload: {
                    work_done:      workDone,
                    output_url:     outputUrl,
                    notes_for_next: notesForNext,
                },
            });
            onClose();
        } catch (err: any) {
            setError(err?.response?.data?.message ?? t('Submission failed.'));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 backdrop-blur-sm"
            style={{ background: 'rgba(0,0,0,.7)' }}
        >
            <div
                className="w-full max-w-lg p-7 shadow-2xl"
                style={{
                    background: '#071630',
                    border: '1px solid rgba(255,255,255,.1)',
                    borderRadius: '20px',
                }}
            >
                {/* Header */}
                <div className="mb-6 flex items-start justify-between">
                    <div>
                        <span className="fc-subtitle">{t('Shift Handover')}</span>
                        <h2
                            className="text-xl font-semibold text-white"
                            style={{ fontFamily: "'Urbanist', sans-serif" }}
                        >
                            {t('Submit Shift')}
                        </h2>
                        <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,.5)' }}>
                            <span className="text-white/70">{project.title}</span>
                            {' '}&mdash;{' '}{t('advancing to')}{' '}
                            <span className="font-semibold" style={{ color: '#4A7CD2' }}>
                                {t(nextStateLabel)}
                            </span>
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 transition-colors hover:bg-white/5"
                        style={{ color: 'rgba(255,255,255,.4)' }}
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Time spent */}
                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Time Spent (minutes)')}{' '}
                            <span style={{ color: '#e7505a' }}>*</span>
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={timeSpent}
                            onChange={(e) => setTimeSpent(e.target.value)}
                            placeholder={t('e.g. 60')}
                            className="fc-input"
                        />
                    </div>

                    {/* Work done */}
                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Work Done')}{' '}
                            <span style={{ color: '#e7505a' }}>*</span>
                        </label>
                        <textarea
                            rows={3}
                            value={workDone}
                            onChange={(e) => setWorkDone(e.target.value)}
                            placeholder={t('Describe what you completed this shift…')}
                            className="fc-input resize-none"
                        />
                    </div>

                    {/* Output URL */}
                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Output URL')}{' '}
                            <span style={{ color: 'rgba(255,255,255,.3)' }}>{t('(optional)')}</span>
                        </label>
                        <input
                            type="url"
                            value={outputUrl}
                            onChange={(e) => setOutputUrl(e.target.value)}
                            placeholder="https://drive.google.com/…"
                            className="fc-input"
                        />
                    </div>

                    {/* Notes for next shift */}
                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Notes for Next Shift')}{' '}
                            <span style={{ color: 'rgba(255,255,255,.3)' }}>{t('(optional)')}</span>
                        </label>
                        <textarea
                            rows={3}
                            value={notesForNext}
                            onChange={(e) => setNotesForNext(e.target.value)}
                            placeholder={t('Context the next operator needs to know…')}
                            className="fc-input resize-none"
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p
                            className="rounded-xl px-4 py-3 text-sm"
                            style={{
                                background: 'rgba(231,80,90,.1)',
                                border: '1px solid rgba(231,80,90,.35)',
                                color: '#e7505a',
                            }}
                        >
                            {error}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="fc-btn-outline"
                        >
                            {t('Cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="fc-btn-primary"
                        >
                            <Send className="h-4 w-4" />
                            {submitting ? t('Submitting…') : t('Submit Shift')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl border border-gray-800 bg-gray-950 p-6 shadow-2xl">
                {/* Header */}
                <div className="mb-5 flex items-start justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-100">{t('Submit Shift')}</h2>
                        <p className="mt-0.5 text-sm text-gray-500">
                            <span className="text-gray-300">{project.title}</span>
                            {' '}— {t('advancing to')}{' '}
                            <span className="font-medium text-violet-400">{t(nextStateLabel)}</span>
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Time spent */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Time Spent (minutes)')} <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={timeSpent}
                            onChange={(e) => setTimeSpent(e.target.value)}
                            placeholder={t('e.g. 60')}
                            className="w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    {/* Work done */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Work Done')} <span className="text-red-400">*</span>
                        </label>
                        <textarea
                            rows={3}
                            value={workDone}
                            onChange={(e) => setWorkDone(e.target.value)}
                            placeholder={t('Describe what you completed this shift…')}
                            className="w-full resize-none rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    {/* Output URL */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Output URL')} <span className="text-gray-600">{t('(optional)')}</span>
                        </label>
                        <input
                            type="url"
                            value={outputUrl}
                            onChange={(e) => setOutputUrl(e.target.value)}
                            placeholder="https://drive.google.com/…"
                            className="w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    {/* Notes for next shift */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Notes for Next Shift')} <span className="text-gray-600">{t('(optional)')}</span>
                        </label>
                        <textarea
                            rows={3}
                            value={notesForNext}
                            onChange={(e) => setNotesForNext(e.target.value)}
                            placeholder={t('Context the next operator needs to know…')}
                            className="w-full resize-none rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="rounded-lg border border-red-800/50 bg-red-900/20 px-3 py-2 text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-400 transition-colors hover:border-gray-500 hover:text-gray-300"
                        >
                            {t('Cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-50"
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

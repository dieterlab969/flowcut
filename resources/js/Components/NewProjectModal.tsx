import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import client from '../api/client';

interface Props {
    onClose: () => void;
    onCreate: () => void;
}

export default function NewProjectModal({ onClose, onCreate }: Props) {
    const { t } = useTranslation();
    const [projectId, setProjectId]     = useState('');
    const [title, setTitle]             = useState('');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting]   = useState(false);
    const [error, setError]             = useState('');

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        if (!projectId || !title) {
            setError(t('Project ID and title are required.'));
            return;
        }
        setSubmitting(true);
        try {
            await client.post('/v1/projects', { project_id: projectId, title, description });
            onCreate();
        } catch (err: any) {
            const msg = err?.response?.data?.errors
                ? Object.values(err.response.data.errors).flat().join(' ')
                : err?.response?.data?.message ?? t('Failed to create project.');
            setError(msg);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950 p-6 shadow-2xl">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-100">{t('New Project')}</h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Project ID')} <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={projectId}
                            onChange={(e) => setProjectId(e.target.value.toUpperCase())}
                            placeholder="VID_2607_ANIME01"
                            className="w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 font-mono text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                        <p className="mt-1 text-xs text-gray-600">{t('Unique identifier — e.g. VID_2607_ANIME01')}</p>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Title')} <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Anime Short — Episode 01"
                            className="w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">
                            {t('Description')} <span className="text-gray-600">{t('(optional)')}</span>
                        </label>
                        <textarea
                            rows={2}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder={t('Brief description of this video project…')}
                            className="w-full resize-none rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    {error && (
                        <p className="rounded-lg border border-red-800/50 bg-red-900/20 px-3 py-2 text-sm text-red-400">
                            {error}
                        </p>
                    )}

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
                            <Plus className="h-4 w-4" />
                            {submitting ? t('Creating…') : t('Create Project')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

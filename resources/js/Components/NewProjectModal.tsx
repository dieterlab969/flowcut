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
            setError(String(msg));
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
                className="w-full max-w-md p-7 shadow-2xl"
                style={{
                    background: '#071630',
                    border: '1px solid rgba(255,255,255,.1)',
                    borderRadius: '20px',
                }}
            >
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <span className="fc-subtitle">{t('Pipeline')}</span>
                        <h2
                            className="text-xl font-semibold text-white"
                            style={{ fontFamily: "'Urbanist', sans-serif" }}
                        >
                            {t('New Project')}
                        </h2>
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
                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Project ID')}{' '}
                            <span style={{ color: '#e7505a' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={projectId}
                            onChange={(e) => setProjectId(e.target.value.toUpperCase())}
                            placeholder="VID_2607_ANIME01"
                            className="fc-input font-mono"
                        />
                        <p className="mt-1.5 text-xs" style={{ color: 'rgba(255,255,255,.3)' }}>
                            {t('Unique identifier — e.g. VID_2607_ANIME01')}
                        </p>
                    </div>

                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Title')}{' '}
                            <span style={{ color: '#e7505a' }}>*</span>
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Anime Short — Episode 01"
                            className="fc-input"
                        />
                    </div>

                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Description')}{' '}
                            <span style={{ color: 'rgba(255,255,255,.35)' }}>{t('(optional)')}</span>
                        </label>
                        <textarea
                            rows={2}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder={t('Brief description of this video project…')}
                            className="fc-input resize-none"
                        />
                    </div>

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
                            <Plus className="h-4 w-4" />
                            {submitting ? t('Creating…') : t('Create Project')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

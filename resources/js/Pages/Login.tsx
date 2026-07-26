import React, { useState } from 'react';
import { Film } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../Contexts/AuthContext';
import LanguageSwitcher from '../Components/LanguageSwitcher';

export default function Login() {
    const { login } = useAuth();
    const { t } = useTranslation();
    const [email, setEmail]       = useState('operator@flowcut.dev');
    const [password, setPassword] = useState('password');
    const [error, setError]       = useState('');
    const [loading, setLoading]   = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
        } catch {
            setError(t('Invalid email or password.'));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-full flex-col items-center justify-center bg-gray-950 px-4">
            {/* Language switcher — top right */}
            <div className="absolute right-6 top-5">
                <LanguageSwitcher />
            </div>

            {/* Logo */}
            <div className="mb-8 flex flex-col items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600">
                    <Film className="h-7 w-7 text-white" />
                </div>
                <div className="text-center">
                    <h1 className="text-2xl font-bold tracking-tight text-white">FlowCut</h1>
                    <p className="mt-1 text-sm text-gray-500">{t('Asynchronous Video Production Pipeline')}</p>
                </div>
            </div>

            {/* Card */}
            <div className="w-full max-w-sm rounded-2xl border border-gray-800 bg-gray-900 p-8">
                <h2 className="mb-6 text-lg font-semibold text-gray-100">{t('Sign In')}</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">{t('Email')}</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2.5 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-300">{t('Password')}</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2.5 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                        />
                    </div>

                    {error && (
                        <p className="rounded-lg border border-red-800/50 bg-red-900/20 px-3 py-2 text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-violet-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-50"
                    >
                        {loading ? t('Signing in…') : t('Sign In')}
                    </button>
                </form>
            </div>

            <p className="mt-6 text-xs text-gray-600">
                Demo: operator@flowcut.dev / password
            </p>
        </div>
    );
}

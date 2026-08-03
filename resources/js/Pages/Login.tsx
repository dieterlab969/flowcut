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
        <div
            className="relative flex min-h-full flex-col items-center justify-center px-4"
            style={{ background: '#000A5B' }}
        >
            {/* Language switcher */}
            <div className="absolute right-6 top-5">
                <LanguageSwitcher />
            </div>

            {/* Logo mark */}
            <div className="mb-10 flex flex-col items-center gap-4">
                <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg"
                    style={{ background: '#4A7CD2' }}
                >
                    <Film className="h-8 w-8 text-white" />
                </div>
                <div className="text-center">
                    <h1
                        className="text-3xl font-bold tracking-tight text-white"
                        style={{ fontFamily: "'Urbanist', sans-serif", letterSpacing: '-0.025em' }}
                    >
                        FlowCut
                    </h1>
                    <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,.5)' }}>
                        {t('Asynchronous Video Production Pipeline')}
                    </p>
                </div>
            </div>

            {/* Card */}
            <div
                className="w-full max-w-sm p-8 shadow-2xl"
                style={{
                    background: '#071630',
                    border: '1px solid rgba(255,255,255,.08)',
                    borderRadius: '20px',
                }}
            >
                {/* Section subtitle pattern */}
                <span className="fc-subtitle">{t('Welcome back')}</span>
                <h2
                    className="mb-6 text-xl font-semibold text-white"
                    style={{ fontFamily: "'Urbanist', sans-serif" }}
                >
                    {t('Sign In')}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Email')}
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="fc-input"
                        />
                    </div>

                    <div>
                        <label
                            className="mb-2 block text-sm font-medium"
                            style={{ color: 'rgba(255,255,255,.7)' }}
                        >
                            {t('Password')}
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="fc-input"
                        />
                    </div>

                    {error && (
                        <p
                            className="rounded-lg px-4 py-3 text-sm"
                            style={{
                                background: 'rgba(231,80,90,.1)',
                                border: '1px solid rgba(231,80,90,.4)',
                                color: '#e7505a',
                            }}
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="fc-btn-primary w-full justify-center py-2.5"
                    >
                        {loading ? t('Signing in…') : t('Sign In')}
                    </button>
                </form>
            </div>

            <p className="mt-8 text-xs" style={{ color: 'rgba(255,255,255,.3)' }}>
                Demo: operator@flowcut.dev / password
            </p>
        </div>
    );
}

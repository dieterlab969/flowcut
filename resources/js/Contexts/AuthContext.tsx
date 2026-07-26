import React, { createContext, useContext, useEffect, useState } from 'react';
import client from '../api/client';
import type { User } from '../Types';

interface AuthContextValue {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser]       = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Restore session on mount
    useEffect(() => {
        const token = localStorage.getItem('flowcut_token');
        if (!token) {
            setLoading(false);
            return;
        }
        client
            .get('/auth/me')
            .then((res) => setUser(res.data.user))
            .catch(() => localStorage.removeItem('flowcut_token'))
            .finally(() => setLoading(false));
    }, []);

    async function login(email: string, password: string) {
        const res = await client.post('/auth/login', { email, password });
        localStorage.setItem('flowcut_token', res.data.token);
        setUser(res.data.user);
    }

    async function logout() {
        try {
            await client.post('/auth/logout');
        } finally {
            localStorage.removeItem('flowcut_token');
            setUser(null);
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
}

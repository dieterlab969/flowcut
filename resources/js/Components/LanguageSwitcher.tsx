import React from 'react';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
    { code: 'en', label: 'EN' },
    { code: 'vi', label: 'VI' },
];

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();
    const current = i18n.language;

    return (
        <div
            className="flex rounded-lg p-0.5 text-xs font-semibold"
            style={{
                background: '#071630',
                border: '1px solid rgba(255,255,255,.08)',
            }}
        >
            {LANGUAGES.map(({ code, label }) => (
                <button
                    key={code}
                    onClick={() => i18n.changeLanguage(code)}
                    className="rounded px-2.5 py-1 transition-all"
                    style={{
                        background: current === code ? 'rgba(74,124,210,.25)' : 'transparent',
                        color:      current === code ? '#4A7CD2'              : 'rgba(255,255,255,.4)',
                    }}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}

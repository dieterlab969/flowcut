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
        <div className="flex rounded-lg border border-gray-800 bg-gray-900 p-0.5 text-xs font-medium">
            {LANGUAGES.map(({ code, label }) => (
                <button
                    key={code}
                    onClick={() => i18n.changeLanguage(code)}
                    className={`rounded px-2.5 py-1 transition-colors ${
                        current === code
                            ? 'bg-gray-700 text-white'
                            : 'text-gray-500 hover:text-gray-300'
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}

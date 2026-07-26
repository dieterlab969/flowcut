import React from 'react';
import { CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ProjectState } from '../Types';
import { STATE_ORDER, STATE_LABELS } from '../Types';

interface Props {
    currentState: ProjectState;
}

export default function StateTimeline({ currentState }: Props) {
    const { t } = useTranslation();
    const currentIndex = STATE_ORDER.indexOf(currentState);

    return (
        <div className="flex items-start gap-0">
            {STATE_ORDER.map((state, i) => {
                const done    = i < currentIndex;
                const active  = i === currentIndex;

                return (
                    <React.Fragment key={state}>
                        {/* Node */}
                        <div className="flex flex-col items-center">
                            <div
                                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-colors ${
                                    done
                                        ? 'border-emerald-500 bg-emerald-500'
                                        : active
                                        ? 'border-violet-500 bg-violet-500/20'
                                        : 'border-gray-700 bg-gray-900'
                                }`}
                            >
                                {done ? (
                                    <CheckCircle className="h-4 w-4 text-white" />
                                ) : active ? (
                                    <div className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                                ) : (
                                    <div className="h-2 w-2 rounded-full bg-gray-700" />
                                )}
                            </div>
                            <span
                                className={`mt-1.5 max-w-[72px] text-center text-[10px] leading-tight ${
                                    done
                                        ? 'text-emerald-400'
                                        : active
                                        ? 'font-semibold text-violet-300'
                                        : 'text-gray-600'
                                }`}
                            >
                                {t(STATE_LABELS[state])}
                            </span>
                        </div>

                        {/* Connector line */}
                        {i < STATE_ORDER.length - 1 && (
                            <div
                                className={`mt-3 h-0.5 flex-1 ${
                                    i < currentIndex ? 'bg-emerald-600' : 'bg-gray-800'
                                }`}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}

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
                const done   = i < currentIndex;
                const active = i === currentIndex;

                return (
                    <React.Fragment key={state}>
                        {/* Node */}
                        <div className="flex flex-col items-center">
                            <div
                                className="flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-300"
                                style={{
                                    borderColor: done   ? '#22c55e'
                                               : active ? '#4A7CD2'
                                               : 'rgba(255,255,255,.15)',
                                    background:  done   ? '#22c55e'
                                               : active ? 'rgba(74,124,210,.2)'
                                               : 'rgba(255,255,255,.04)',
                                }}
                            >
                                {done ? (
                                    <CheckCircle className="h-4 w-4 text-white" />
                                ) : active ? (
                                    <div
                                        className="h-2.5 w-2.5 rounded-full"
                                        style={{ background: '#4A7CD2' }}
                                    />
                                ) : (
                                    <div
                                        className="h-2 w-2 rounded-full"
                                        style={{ background: 'rgba(255,255,255,.15)' }}
                                    />
                                )}
                            </div>
                            <span
                                className="mt-1.5 max-w-[72px] text-center text-[10px] leading-tight"
                                style={{
                                    color:      done   ? '#22c55e'
                                              : active ? '#4A7CD2'
                                              : 'rgba(255,255,255,.3)',
                                    fontWeight: active ? 600 : 400,
                                }}
                            >
                                {t(STATE_LABELS[state])}
                            </span>
                        </div>

                        {/* Connector */}
                        {i < STATE_ORDER.length - 1 && (
                            <div
                                className="mt-3 h-0.5 flex-1 transition-colors duration-300"
                                style={{
                                    background: i < currentIndex
                                        ? '#22c55e'
                                        : 'rgba(255,255,255,.08)',
                                }}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}

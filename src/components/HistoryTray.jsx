import React, { useState, useEffect } from 'react';

const TrashIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
);

export default function HistoryTray({ currentHex, onSelect }) {
    const [history, setHistory] = useState(() => {
        try {
            const saved = localStorage.getItem('ci-history');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Save on every history update
    useEffect(() => {
        try {
            localStorage.setItem('ci-history', JSON.stringify(history));
        } catch { }
    }, [history]);

    // Keep history up to date with new viewed colors
    useEffect(() => {
        if (currentHex) {
            setHistory(prev => {
                const h = currentHex.toUpperCase();
                const filtered = prev.filter(c => c !== h);
                return [h, ...filtered].slice(0, 12); // keep last 12
            });
        }
    }, [currentHex]);

    const removeColor = (e, hex) => {
        e.stopPropagation();
        setHistory(prev => prev.filter(c => c !== hex));
    };

    const clearHistory = () => {
        setHistory([]);
    };

    if (history.length === 0) return null;

    return (
        <div className="fade-in" style={{
            position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
            zIndex: 9000,
            background: 'var(--card-bg)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid var(--border)',
            borderRadius: '999px',
            padding: '0.5rem 0.5rem 0.5rem 1rem',
            display: 'flex', alignItems: 'center', gap: '1rem',
            boxShadow: 'var(--shadow-hover)'
        }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                History
            </div>

            <div style={{ display: 'flex', gap: '0.375rem', alignItems: 'center' }}>
                {history.map((hex, i) => {
                    const isCurrent = currentHex && hex === currentHex.toUpperCase();
                    return (
                        <div
                            key={`${hex}-${i}`}
                            onClick={() => onSelect(hex)}
                            role="button"
                            tabIndex={0}
                            aria-label={`Select saved color ${hex}`}
                            style={{
                                width: '1.75rem', height: '1.75rem',
                                borderRadius: '50%',
                                backgroundColor: hex,
                                cursor: 'pointer',
                                border: '1px solid rgba(0,0,0,0.1)',
                                boxShadow: isCurrent ? '0 0 0 2px var(--bg), 0 0 0 4px var(--color-primary)' : 'none',
                                transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease',
                                position: 'relative',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'scale(1.2)';
                                const btn = e.currentTarget.querySelector('button');
                                if (btn) btn.style.opacity = 1;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'scale(1)';
                                const btn = e.currentTarget.querySelector('button');
                                if (btn) btn.style.opacity = 0;
                            }}
                        >
                            <button
                                onClick={(e) => removeColor(e, hex)}
                                style={{
                                    position: 'absolute', inset: 0,
                                    background: 'rgba(0,0,0,0.4)', color: '#fff',
                                    border: 'none', borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    opacity: 0, transition: 'opacity 0.2s ease', cursor: 'pointer'
                                }}
                                title="Remove"
                            >
                                <TrashIcon />
                            </button>
                        </div>
                    );
                })}
            </div>

            <button
                onClick={clearHistory}
                style={{
                    background: 'transparent', border: 'none',
                    color: 'var(--muted)', fontSize: '0.75rem', fontWeight: 500,
                    cursor: 'pointer', padding: '0.25rem 0.5rem',
                    borderRadius: '999px', transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >
                Clear
            </button>
        </div>
    );
}

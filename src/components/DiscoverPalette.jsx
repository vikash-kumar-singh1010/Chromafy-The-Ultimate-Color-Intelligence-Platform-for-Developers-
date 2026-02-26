import React, { useMemo } from 'react';
import ALL_COLORS from '../data/colors';

export default function DiscoverPalette({ onSelect }) {
    // Get 6 random colors for the discover area
    const randomColors = useMemo(() => {
        const shuffled = [...ALL_COLORS].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 6);
    }, []);

    return (
        <div className="fade-in layout-container" style={{
            marginTop: '3rem',
            display: 'flex', flexDirection: 'column', gap: '1rem'
        }}>
            <h3 style={{
                fontSize: '0.875rem', fontWeight: 600, color: 'var(--muted)',
                textTransform: 'uppercase', letterSpacing: '0.05em',
                textAlign: 'center', marginBottom: '0.5rem'
            }}>
                Discover
            </h3>

            <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
                gap: '0.75rem', width: '100%'
            }}>
                {randomColors.map((color, i) => (
                    <div
                        key={`${color.hex}-${i}`}
                        onClick={() => onSelect({ ...color, matchType: 'exact' })}
                        role="button"
                        tabIndex={0}
                        style={{
                            aspectRatio: '1', borderRadius: '1rem',
                            backgroundColor: color.hex,
                            cursor: 'pointer',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-base)',
                            transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
                            display: 'flex', alignItems: 'flex-end', padding: '0.5rem'
                        }}
                        title={color.name}
                        onMouseEnter={e => {
                            e.currentTarget.style.transform = 'scale(1.08) translateY(-4px)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.transform = 'scale(1) translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-base)';
                        }}
                    >
                        <div style={{
                            background: 'var(--card-bg)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                            padding: '0.25rem 0.5rem', borderRadius: '0.5rem',
                            fontSize: '0.625rem', fontWeight: 600, color: 'var(--text)',
                            width: '100%', textAlign: 'center',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                            border: '1px solid var(--border)'
                        }}>
                            {color.name}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

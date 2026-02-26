import React from 'react';
import { getHarmonies, getColorFormats } from '../utils/colorUtils';

export default function HarmonyPalette({ hex, onCopy }) {
    const harmonies = getHarmonies(hex);

    const renderRow = (title, colors) => (
        <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                {title}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {colors.map((c, i) => {
                    const isBase = c.toUpperCase() === hex.toUpperCase() && title !== 'Monochromatic';
                    const isMonoBase = title === 'Monochromatic' && i === 2; // middle color
                    const highlight = isBase || isMonoBase;

                    return (
                        <div
                            key={`${c}-${i}`}
                            onClick={() => onCopy(c.toUpperCase(), 'HEX')}
                            style={{
                                height: '3rem', flex: 1, minWidth: '3rem',
                                backgroundColor: c,
                                borderRadius: '0.5rem',
                                cursor: 'pointer',
                                border: highlight ? '2px solid var(--text)' : '1px solid rgba(0,0,0,0.1)',
                                boxShadow: highlight ? '0 0 0 2px var(--bg)' : 'none',
                                transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                position: 'relative'
                            }}
                            title={`Copy ${c.toUpperCase()}`}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    );
                })}
            </div>
        </div>
    );

    return (
        <div className="fade-in" style={{ marginTop: '2.5rem' }}>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '1.25rem', color: 'var(--text)' }}>
                Color Harmonies
            </h3>
            <div style={{
                padding: '1.5rem', borderRadius: '1rem',
                border: '1px solid var(--border)',
                background: 'var(--card-bg)',
            }}>
                {renderRow('Complementary', harmonies.complementary)}
                {renderRow('Analogous', harmonies.analogous)}
                {renderRow('Triadic', harmonies.triadic)}
                {renderRow('Monochromatic', harmonies.monochromatic)}
            </div>
        </div>
    );
}

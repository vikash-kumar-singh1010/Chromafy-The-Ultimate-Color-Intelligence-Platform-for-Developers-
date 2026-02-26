import React from 'react';
import { getColorFormats, getContrastColor } from '../utils/colorUtils';

const CopyIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
);

export default function ColorCard({ color, onCopy }) {
    if (!color) return null;
    const formats = getColorFormats(color.hex);
    const contrast = getContrastColor(color.hex);

    const items = [
        { label: 'HEX', value: formats.hex },
        { label: 'RGB', value: formats.rgb },
        { label: 'HSL', value: formats.hsl },
    ];

    return (
        <div className="glass color-card" style={{ padding: '1.5rem', marginTop: '1rem' }}>
            {/* Color preview */}
            <div
                className="color-preview"
                style={{
                    backgroundColor: color.hex,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem',
                }}
            >
                <span style={{
                    color: contrast, fontWeight: 700, fontSize: '1.25rem',
                    letterSpacing: '0.02em',
                }}>
                    {color.name}
                </span>
            </div>

            {/* Color values */}
            <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '0.75rem',
            }}>
                {items.map(({ label, value }) => (
                    <div
                        key={label}
                        style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '0.75rem 1rem',
                            borderRadius: '0.75rem',
                            border: '1px solid var(--border)',
                            background: 'color-mix(in srgb, var(--card) 60%, transparent)',
                        }}
                    >
                        <div>
                            <div style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.125rem' }}>
                                {label}
                            </div>
                            <div style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.875rem' }}>
                                {value}
                            </div>
                        </div>
                        <button
                            className="copy-btn"
                            onClick={() => onCopy(value, label)}
                            aria-label={`Copy ${label} value`}
                        >
                            <CopyIcon /> Copy
                        </button>
                    </div>
                ))}
            </div>

            {/* Extra info */}
            <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
                marginTop: '1rem', fontSize: '0.75rem', color: 'var(--muted)',
            }}>
                <span>R: {formats.r}</span>
                <span>·</span>
                <span>G: {formats.g}</span>
                <span>·</span>
                <span>B: {formats.b}</span>
                <span style={{ marginLeft: 'auto' }}>
                    H: {formats.h}° · S: {formats.s}% · L: {formats.l}%
                </span>
            </div>
        </div>
    );
}

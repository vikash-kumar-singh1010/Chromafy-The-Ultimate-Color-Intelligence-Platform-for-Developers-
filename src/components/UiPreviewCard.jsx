import React from 'react';
import { shadeColor, getContrastColor } from '../utils/colorUtils';

export default function UiPreviewCard({ hex }) {
    if (!hex) return null;
    const textColor = getContrastColor(hex);
    const darkerShade = shadeColor(hex, -15);
    const lighterShade = shadeColor(hex, 15);

    return (
        <div className="glass fade-in" style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            overflow: 'hidden',
            position: 'relative'
        }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
                UI Context Preview
            </h3>

            {/* Simulated SaaS Dashboard Widget */}
            <div style={{
                borderRadius: '1rem',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
            }}>
                {/* Simulated Header Gradient */}
                <div style={{
                    height: '80px',
                    background: `linear-gradient(135deg, ${lighterShade}, ${hex}, ${darkerShade})`,
                    position: 'relative'
                }}>
                    {/* Simulated Abstract Chart/Wave */}
                    <div style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40px',
                        background: 'linear-gradient(to top, var(--bg) 0%, transparent 100%)',
                        opacity: 0.9
                    }} />
                </div>

                {/* Dashboard Metrics Area */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '0.8125rem', color: 'var(--muted)', fontWeight: 500, marginBottom: '0.25rem' }}>
                                Total Revenue
                            </div>
                            <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}>
                                $48,250.00
                            </div>
                        </div>
                        {/* Dynamic Badge */}
                        <div style={{
                            padding: '0.375rem 0.75rem',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            background: `color-mix(in srgb, ${hex} 15%, transparent)`,
                            color: hex,
                            border: `1px solid color-mix(in srgb, ${hex} 30%, transparent)`,
                            display: 'flex', alignItems: 'center', gap: '0.375rem'
                        }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                                <polyline points="16 7 22 7 22 13"></polyline>
                            </svg>
                            +12.5%
                        </div>
                    </div>

                    {/* Dynamic Progress Bar */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--muted)' }}>Monthly Goal</span>
                            <span style={{ fontWeight: 600 }}>82%</span>
                        </div>
                        <div style={{ height: '6px', background: 'var(--border)', borderRadius: '999px', overflow: 'hidden' }}>
                            <div style={{ width: '82%', height: '100%', background: hex, borderRadius: '999px' }} />
                        </div>
                    </div>

                    {/* Simulated CTAs */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                        <button style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: '1px solid var(--border)',
                            background: 'transparent',
                            color: 'var(--text)',
                            fontWeight: 500,
                            fontSize: '0.875rem',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                        }}>
                            View Report
                        </button>
                        <button style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            background: hex,
                            color: textColor,
                            fontWeight: 500,
                            fontSize: '0.875rem',
                            cursor: 'pointer',
                            boxShadow: `0 4px 12px ${hex}40`,
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                            onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = `0 6px 16px ${hex}60`; }}
                            onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = `0 4px 12px ${hex}40`; }}
                        >
                            Export Data
                        </button>
                    </div>

                </div>
            </div>

            <div style={{ fontSize: '0.8125rem', color: 'var(--muted)', textAlign: 'center', fontStyle: 'italic' }}>
                Preview simulating typical dashboard widget layout and contrast rendering.
            </div>
        </div>
    );
}

import React from 'react';
import { getContrastRatio } from '../utils/colorUtils';

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#10b981' }}>
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const CrossIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ef4444' }}>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);

const ContrastBadge = ({ passes, label }) => (
    <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
        fontSize: '0.75rem', fontWeight: 600,
        padding: '0.25rem 0.5rem', borderRadius: '0.25rem',
        background: passes ? 'color-mix(in srgb, #10b981 10%, transparent)' : 'color-mix(in srgb, #ef4444 10%, transparent)',
        color: passes ? '#059669' : '#b91c1c',
    }} className={passes ? 'theme-dark-pass' : 'theme-dark-fail'}>
        {passes ? <CheckIcon /> : <CrossIcon />}
        {label}
    </div>
);

export default function ContrastChecker({ hex }) {
    const ratioWhite = getContrastRatio(hex, '#FFFFFF');
    const ratioBlack = getContrastRatio(hex, '#000000');

    // AA normal text requires 4.5:1, AAA requires 7:1
    // AA large text requires 3:1, AAA requires 4.5:1

    const renderCard = (bg, text, ratio, name) => {
        const isWhiteText = text === '#FFFFFF';
        const passesAA = ratio >= 4.5;
        const passesAALarge = ratio >= 3.0;
        const passesAAA = ratio >= 7.0;

        return (
            <div style={{
                flex: 1, minWidth: '200px',
                padding: '1.25rem', borderRadius: '0.75rem',
                border: '1px solid var(--border)',
                background: 'var(--card-bg)',
            }}>
                <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    marginBottom: '1rem'
                }}>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {name}
                    </span>
                    <span style={{ fontSize: '1.125rem', fontWeight: 700, fontFamily: 'monospace' }}>
                        {ratio.toFixed(2)}<span style={{ fontSize: '0.875rem', color: 'var(--muted)', fontWeight: 500 }}>:1</span>
                    </span>
                </div>

                {/* Demo */}
                <div style={{
                    background: bg, color: text,
                    padding: '1rem', borderRadius: '0.5rem',
                    marginBottom: '1rem', border: '1px solid rgba(0,0,0,0.05)'
                }}>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.25rem' }}>Large Text</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 400 }}>Regular paragraph text preview</div>
                </div>

                {/* Results */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text)' }}>Normal Text (AA)</span>
                        <ContrastBadge passes={passesAA} label={passesAA ? 'Pass' : 'Fail'} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text)' }}>Large Text (AA)</span>
                        <ContrastBadge passes={passesAALarge} label={passesAALarge ? 'Pass' : 'Fail'} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--text)' }}>AAA Level</span>
                        <ContrastBadge passes={passesAAA} label={passesAAA ? 'Pass' : 'Fail'} />
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="fade-in" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text)' }}>
                Accessibility Contrast (WCAG)
            </h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {renderCard(hex, '#FFFFFF', ratioWhite, 'White Text')}
                {renderCard(hex, '#000000', ratioBlack, 'Black Text')}
            </div>
        </div>
    );
}

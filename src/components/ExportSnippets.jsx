import React, { useMemo } from 'react';
import { generateScale } from '../utils/colorUtils';

const CopyIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
);

export default function ExportSnippets({ color, onCopy }) {
    if (!color || !color.hex) return null;
    const scale = useMemo(() => generateScale(color.hex), [color.hex]);
    const cleanName = color.name.toLowerCase().replace(/\s+/g, '-');

    const tailwindConfig = `'${cleanName}': {
  50: '${scale[50]}',
  100: '${scale[100]}',
  200: '${scale[200]}',
  300: '${scale[300]}',
  400: '${scale[400]}',
  500: '${scale[500]}',
  600: '${scale[600]}',
  700: '${scale[700]}',
  800: '${scale[800]}',
  900: '${scale[900]}',
  950: '${scale[950]}',
}`;

    const cssVariables = `/* CSS Variables — ${color.name} */
--${cleanName}-50: ${scale[50]};
--${cleanName}-100: ${scale[100]};
--${cleanName}-200: ${scale[200]};
--${cleanName}-300: ${scale[300]};
--${cleanName}-400: ${scale[400]};
--${cleanName}-500: ${scale[500]};
--${cleanName}-600: ${scale[600]};
--${cleanName}-700: ${scale[700]};
--${cleanName}-800: ${scale[800]};
--${cleanName}-900: ${scale[900]};
--${cleanName}-950: ${scale[950]};`;

    return (
        <div className="fade-in" style={{ marginTop: '2.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '1rem', color: 'var(--text)' }}>
                Theme Exporter
            </h3>

            {/* Swatch Scale Preview */}
            <div style={{ display: 'flex', width: '100%', height: '40px', borderRadius: '0.75rem', overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid var(--border)' }}>
                {Object.entries(scale).map(([key, hexVal]) => (
                    <div key={key} style={{ flex: 1, backgroundColor: hexVal }} title={`${key}: ${hexVal}`} />
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{
                    padding: '1.25rem', borderRadius: '1rem',
                    background: 'color-mix(in srgb, var(--card-bg) 60%, transparent)',
                    border: '1px solid var(--border)',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Tailwind Config
                        </div>
                        <button className="copy-btn" onClick={() => onCopy(tailwindConfig, 'Tailwind Theme')} style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem' }}>
                            <CopyIcon /> Copy Object
                        </button>
                    </div>
                    <pre style={{ margin: 0, padding: 0, fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text)', opacity: 0.8, overflowX: 'auto' }}>
                        {tailwindConfig}
                    </pre>
                </div>

                <div style={{
                    padding: '1.25rem', borderRadius: '1rem',
                    background: 'color-mix(in srgb, var(--card-bg) 60%, transparent)',
                    border: '1px solid var(--border)',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            CSS Variables
                        </div>
                        <button className="copy-btn" onClick={() => onCopy(cssVariables, 'CSS Variables')} style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem' }}>
                            <CopyIcon /> Copy :root
                        </button>
                    </div>
                    <pre style={{ margin: 0, padding: 0, fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text)', opacity: 0.8, overflowX: 'auto' }}>
                        {cssVariables}
                    </pre>
                </div>
            </div>
        </div>
    );
}

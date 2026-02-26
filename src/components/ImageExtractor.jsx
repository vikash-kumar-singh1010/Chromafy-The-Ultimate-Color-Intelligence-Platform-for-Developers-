import React, { useState, useRef, useCallback } from 'react';
import { rgbToHex } from '../utils/colorUtils';

const ImageUploadIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '0.5rem', opacity: 0.7 }}>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
    </svg>
);

export default function ImageExtractor({ onColorFound }) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const extractDominantColor = useCallback((imgFile) => {
        setError(null);
        const url = URL.createObjectURL(imgFile);
        const img = new Image();

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            // Scale down significantly for performance
            canvas.width = 64;
            canvas.height = 64;
            ctx.drawImage(img, 0, 0, 64, 64);

            try {
                const data = ctx.getImageData(0, 0, 64, 64).data;
                let r = 0, g = 0, b = 0, count = 0;

                // Simple pixel averaging (skipping alpha=0)
                for (let i = 0; i < data.length; i += 4) {
                    if (data[i + 3] > 0) { // If not completely transparent
                        r += data[i];
                        g += data[i + 1];
                        b += data[i + 2];
                        count++;
                    }
                }

                if (count > 0) {
                    r = Math.round(r / count);
                    g = Math.round(g / count);
                    b = Math.round(b / count);

                    const hex = rgbToHex(r, g, b);
                    onColorFound({
                        name: 'Extracted Color',
                        hex: hex,
                        matchType: 'hex',
                        virtual: true
                    });
                }
            } catch (e) {
                setError('Could not extract color. Image might be protected.');
            }
            URL.revokeObjectURL(url);
        };

        img.onerror = () => {
            setError('Invalid image file.');
            URL.revokeObjectURL(url);
        };

        img.src = url;
    }, [onColorFound]);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) extractDominantColor(file);
        }
    }, [extractDominantColor]);

    const handleFileChange = useCallback((e) => {
        if (e.target.files && e.target.files[0]) {
            extractDominantColor(e.target.files[0]);
        }
    }, [extractDominantColor]);

    return (
        <div className="fade-in layout-container" style={{ marginTop: '1.5rem' }}>
            <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                style={{
                    padding: '2rem 1rem',
                    border: `2px dashed ${isDragging ? 'var(--color-primary)' : 'var(--border)'}`,
                    borderRadius: '1rem',
                    background: isDragging ? 'color-mix(in srgb, var(--color-primary) 5%, transparent)' : 'var(--card-bg)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.2s ease', color: 'var(--muted)',
                    textAlign: 'center'
                }}
                onMouseEnter={e => {
                    if (!isDragging) e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.4)';
                }}
                onMouseLeave={e => {
                    if (!isDragging) e.currentTarget.style.borderColor = 'var(--border)';
                }}
            >
                <ImageUploadIcon />
                <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>
                    {isDragging ? 'Drop image here' : 'Drop an image to extract color'}
                </div>
                <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                    or click to browse
                </div>
                {error && <div style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.5rem' }}>{error}</div>}
            </div>
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
            />
        </div>
    );
}

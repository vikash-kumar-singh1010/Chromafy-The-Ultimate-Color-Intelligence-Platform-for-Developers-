import React, { useState, useEffect } from 'react';
import { hslToHex, getColorFormats } from '../utils/colorUtils';

const Slider = ({ label, value, min, max, onChange, background }) => (
    <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {label}
            </label>
            <span style={{ fontSize: '0.8125rem', fontFamily: 'monospace', color: 'var(--muted)', fontWeight: 600 }}>
                {value}{label === 'Hue' ? '°' : '%'}
            </span>
        </div>
        <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
            <div style={{
                position: 'absolute', inset: '6px 0',
                borderRadius: '999px', background,
                boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)'
            }} />
            <input
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={e => onChange(Number(e.target.value))}
                style={{
                    width: '100%', appearance: 'none', background: 'transparent',
                    position: 'relative', zIndex: 1, margin: 0, cursor: 'pointer',
                }}
                className="custom-slider"
            />
        </div>
    </div>
);

export default function HslSliders({ color, onTweak }) {
    const formats = getColorFormats(color.hex);
    const [h, setH] = useState(formats.h);
    const [s, setS] = useState(formats.s);
    const [l, setL] = useState(formats.l);

    // Sync sliders if external color changes
    useEffect(() => {
        const f = getColorFormats(color.hex);
        if (!color.virtual) {
            setH(f.h); setS(f.s); setL(f.l);
        }
    }, [color.hex, color.virtual]);

    const handleUpdate = (newH, newS, newL) => {
        setH(newH); setS(newS); setL(newL);
        const newHex = hslToHex(newH, newS, newL);

        // Only fire if actually changed to prevent loops
        if (newHex.toUpperCase() !== color.hex.toUpperCase()) {
            onTweak({
                name: `Tweaked ${color.name}`,
                hex: newHex,
                matchType: 'similar',
                virtual: true // mark as custom so we don't reset sliders on cycle
            });
        }
    };

    const hueBg = `linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)`;
    const satBg = `linear-gradient(to right, hsl(${h}, 0%, ${l}%), hsl(${h}, 100%, ${l}%))`;
    const litBg = `linear-gradient(to right, #000, hsl(${h}, ${s}%, 50%), #fff)`;

    return (
        <div className="fade-in" style={{ marginTop: '2.5rem' }}>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '1.25rem', color: 'var(--text)' }}>
                Fine-tune Color
            </h3>
            <div style={{
                padding: '1.25rem 1.5rem 0.5rem', borderRadius: '1rem',
                border: '1px solid var(--border)', background: 'var(--card-bg)',
            }}>
                <Slider
                    label="Hue" value={h} min={0} max={360}
                    background={hueBg} onChange={newH => handleUpdate(newH, s, l)}
                />
                <Slider
                    label="Saturation" value={s} min={0} max={100}
                    background={satBg} onChange={newS => handleUpdate(h, newS, l)}
                />
                <Slider
                    label="Lightness" value={l} min={0} max={100}
                    background={litBg} onChange={newL => handleUpdate(h, s, newL)}
                />
            </div>
        </div>
    );
}

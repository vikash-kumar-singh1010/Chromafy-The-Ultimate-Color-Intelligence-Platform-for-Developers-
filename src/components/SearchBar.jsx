import React from 'react';

const SearchIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

export default function SearchBar({ value, onChange, onFocus, onRandom, inputRef }) {
    return (
        <div className="glass" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <div style={{ position: 'absolute', left: '1rem', display: 'flex' }}>
                <SearchIcon />
            </div>
            <input
                ref={inputRef}
                id="color-search-input"
                className="search-input"
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                onFocus={onFocus}
                placeholder="Search colors — try 'blue', '#FF5733', or 'rgb(99,102,241)'"
                autoComplete="off"
                spellCheck="false"
                aria-label="Search colors"
                aria-autocomplete="list"
                style={{ paddingRight: value ? '5rem' : '3.5rem' }}
            />
            <div style={{ position: 'absolute', right: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {value && (
                    <button
                        onClick={() => onChange('')}
                        aria-label="Clear search"
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--muted)', fontSize: '1.25rem', lineHeight: 1,
                            padding: '0.25rem'
                        }}
                    >
                        ✕
                    </button>
                )}
                <div className="tooltip-container">
                    <button
                        onClick={onRandom}
                        aria-label="Random color"
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--color-primary)', fontSize: '1.5rem', lineHeight: 1,
                            padding: '0.25rem', display: 'flex', alignItems: 'center',
                            transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15) rotate(12deg)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
                    >
                        ✧
                    </button>
                    <span className="tooltip-text">Surprise me</span>
                </div>
            </div>
        </div>
    );
}

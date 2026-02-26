import React, { useEffect, useRef } from 'react';

const BADGE_MAP = {
    exact: { className: 'badge-exact', label: 'Exact' },
    partial: { className: 'badge-partial', label: 'Partial' },
    hex: { className: 'badge-hex', label: 'HEX' },
    rgb: { className: 'badge-rgb', label: 'RGB' },
    similar: { className: 'badge-similar', label: 'Similar' },
};

export default function SuggestionList({ results, activeIndex, onSelect }) {
    const listRef = useRef(null);

    useEffect(() => {
        if (listRef.current && activeIndex >= 0) {
            const active = listRef.current.children[activeIndex];
            if (active) {
                active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            }
        }
    }, [activeIndex]);

    if (!results.length) return null;

    return (
        <div
            className="glass suggestion-list"
            ref={listRef}
            role="listbox"
            id="suggestion-listbox"
            style={{ marginTop: '0.5rem', padding: '0.375rem 0' }}
        >
            {results.map((item, i) => {
                const badge = BADGE_MAP[item.matchType];
                return (
                    <div
                        key={`${item.name}-${item.hex}-${i}`}
                        className={`suggestion-item${i === activeIndex ? ' active' : ''}`}
                        role="option"
                        aria-selected={i === activeIndex}
                        onClick={() => onSelect(item)}
                    >
                        <div
                            className="color-swatch"
                            style={{ backgroundColor: item.hex }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{
                                fontWeight: 600, fontSize: '0.9375rem',
                                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                            }}>
                                {item.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontFamily: 'monospace' }}>
                                {item.hex}
                            </div>
                        </div>
                        {badge && (
                            <span className={`match-badge ${badge.className}`}>
                                {badge.label}
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

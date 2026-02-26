import React, { useState, useRef, useCallback, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SuggestionList from './components/SuggestionList';
import ColorCard from './components/ColorCard';
import UiPreviewCard from './components/UiPreviewCard';
import ContrastChecker from './components/ContrastChecker';
import HarmonyPalette from './components/HarmonyPalette';
import ExportSnippets from './components/ExportSnippets';
import HslSliders from './components/HslSliders';
import HistoryTray from './components/HistoryTray';
import DiscoverPalette from './components/DiscoverPalette';
import ImageExtractor from './components/ImageExtractor';
import Toast from './components/Toast';
import ThemeToggle from './components/ThemeToggle';
import useDebounce from './hooks/useDebounce';
import useTheme from './hooks/useTheme';
import useClipboard from './hooks/useClipboard';
import useSearch from './hooks/useSearch';
import ALL_COLORS from './data/colors';

export default function App() {
    const [query, setQuery] = useState('');
    const [selectedColor, setSelectedColor] = useState(null);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const inputRef = useRef(null);

    const { theme, toggleTheme } = useTheme();
    const { copy, toasts } = useClipboard();
    const debouncedQuery = useDebounce(query, 150);
    const { results } = useSearch(debouncedQuery);

    // Reset active index when results change
    useEffect(() => { setActiveIndex(-1); }, [results]);

    const handleSelect = useCallback((color) => {
        setSelectedColor(color);
        setQuery(color.name);
        setShowSuggestions(false);
        setActiveIndex(-1);
    }, []);

    const handleChange = useCallback((val) => {
        setQuery(val);
        setShowSuggestions(true);
        if (!val) setSelectedColor(null);
    }, []);

    // Custom tweak handler
    const handleTweak = useCallback((newColor) => {
        setSelectedColor(newColor);
        setQuery(newColor.hex);
    }, []);

    // Randomize handler
    const handleRandom = useCallback(() => {
        const randomItem = ALL_COLORS[Math.floor(Math.random() * ALL_COLORS.length)];
        // Fake matchType to show badge
        handleSelect({ ...randomItem, matchType: 'exact' });
    }, [handleSelect]);

    // Keyboard navigation
    const handleKeyDown = useCallback((e) => {
        if (!showSuggestions || !results.length) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setActiveIndex(prev => (prev + 1) % results.length);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setActiveIndex(prev => (prev <= 0 ? results.length - 1 : prev - 1));
                break;
            case 'Enter':
                e.preventDefault();
                if (activeIndex >= 0 && results[activeIndex]) {
                    handleSelect(results[activeIndex]);
                }
                break;
            case 'Escape':
                setShowSuggestions(false);
                setActiveIndex(-1);
                break;
        }
    }, [showSuggestions, results, activeIndex, handleSelect]);

    // Close suggestions on click outside
    useEffect(() => {
        const handler = (e) => {
            if (!e.target.closest('#search-container')) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <>
            {/* Backgrounds */}
            <div className="gradient-bg" />
            <div className="noise-bg" />

            {/* Theme toggle */}
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

            {/* Main content */}
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '3rem 1rem 8rem', // added bottom padding for scroll
            }}>
                {/* Hero */}
                <div className="fade-in layout-container" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.375rem 1rem', borderRadius: '999px',
                        border: '1px solid var(--border)',
                        background: 'var(--card-bg)',
                        backdropFilter: 'blur(8px)',
                        fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)',
                        marginBottom: '1.25rem', letterSpacing: '0.03em',
                    }}>
                        <span style={{
                            width: '6px', height: '6px', borderRadius: '50%',
                            background: '#10b981', boxShadow: '0 0 6px #10b981',
                        }} />
                        COLOR INTELLIGENCE
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        letterSpacing: '-0.03em',
                        marginBottom: '0.75rem',
                    }}>
                        Find any color,{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #6366f1, #a78bfa, #ec4899)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            instantly
                        </span>
                    </h1>

                    <p className="layout-container" style={{
                        fontSize: '1.0625rem',
                        color: 'var(--muted)',
                        lineHeight: 1.6,
                        margin: '0 auto',
                    }}>
                        Search by name, HEX, or RGB. Get instant previews, color codes, and similar shades — all in one place.
                    </p>
                </div>

                {/* Search area */}
                <div
                    id="search-container"
                    style={{ width: '100%', maxWidth: '600px', zIndex: 50, position: 'relative' }}
                    onKeyDown={handleKeyDown}
                >
                    <SearchBar
                        value={query}
                        onChange={handleChange}
                        onFocus={() => setShowSuggestions(true)}
                        onRandom={handleRandom}
                        inputRef={inputRef}
                    />

                    {showSuggestions && results.length > 0 && (
                        <SuggestionList
                            results={results}
                            activeIndex={activeIndex}
                            onSelect={handleSelect}
                        />
                    )}
                </div>

                {/* Selected Color Hub */}
                {selectedColor && (
                    <div className="layout-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <ColorCard
                            color={selectedColor}
                            onCopy={(value, label) => copy(value, label)}
                        />

                        <UiPreviewCard
                            hex={selectedColor.hex}
                        />

                        <HslSliders
                            color={selectedColor}
                            onTweak={handleTweak}
                        />

                        <HarmonyPalette
                            hex={selectedColor.hex}
                            onCopy={(value, label) => copy(value, label)}
                        />

                        <ContrastChecker
                            hex={selectedColor.hex}
                        />

                        <ExportSnippets
                            color={selectedColor}
                            onCopy={(value, label) => copy(value, label)}
                        />
                    </div>
                )}

                {/* Empty State / Discover */}
                {!selectedColor && !showSuggestions && (
                    <>
                        {/* Example hints */}
                        <div className="fade-in" style={{
                            marginTop: '2rem', textAlign: 'center',
                            color: 'var(--muted)', fontSize: '0.8125rem',
                        }}>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                {['blue', '#FF5733', 'rgb(99,102,241)', 'coral'].map(ex => (
                                    <button
                                        key={ex}
                                        onClick={() => { setQuery(ex); setShowSuggestions(true); inputRef.current?.focus(); }}
                                        style={{
                                            padding: '0.375rem 0.875rem', borderRadius: '999px',
                                            border: '1px solid var(--border)', background: 'var(--card-bg)',
                                            backdropFilter: 'blur(8px)', cursor: 'pointer',
                                            color: 'var(--text)', fontSize: '0.8125rem', fontWeight: 500,
                                            transition: 'all 0.2s ease',
                                        }}
                                        onMouseEnter={e => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.color = 'var(--color-primary)'; }}
                                        onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text)'; }}
                                    >
                                        {ex}
                                    </button>
                                ))}
                            </div>
                            <p style={{ marginTop: '0.75rem', opacity: 0.7 }}>
                                Use ↑↓ arrows to navigate · Enter to select · Esc to close
                            </p>
                        </div>

                        {/* Image Dropper */}
                        <ImageExtractor onColorFound={handleSelect} />

                        {/* Discover colors */}
                        <DiscoverPalette onSelect={handleSelect} />
                    </>
                )}
            </div>

            {/* History Tray */}
            <HistoryTray
                currentHex={selectedColor?.hex}
                onSelect={(hex) => {
                    const colorMsg = { name: hex, hex: hex, matchType: 'hex', virtual: true };
                    handleSelect(colorMsg);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
            />

            {/* Toast notifications */}
            <Toast toasts={toasts} />
        </>
    );
}

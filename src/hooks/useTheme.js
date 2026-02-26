import { useState, useEffect, useCallback } from 'react';

export default function useTheme() {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem('ci-theme') || 'dark';
        } catch {
            return 'dark';
        }
    });

    useEffect(() => {
        document.documentElement.className = `theme-${theme}`;
        try { localStorage.setItem('ci-theme', theme); } catch { }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    }, []);

    return { theme, toggleTheme };
}

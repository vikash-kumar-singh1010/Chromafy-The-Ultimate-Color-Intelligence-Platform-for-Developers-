import { useState, useCallback } from 'react';

let toastId = 0;

export default function useClipboard() {
    const [toasts, setToasts] = useState([]);

    const copy = useCallback(async (text, label) => {
        try {
            await navigator.clipboard.writeText(text);
            const id = ++toastId;
            setToasts(prev => [...prev, { id, message: `Copied ${label || text}` }]);
            setTimeout(() => {
                setToasts(prev => prev.filter(t => t.id !== id));
            }, 2400);
        } catch {
            /* fallback – silently fail */
        }
    }, []);

    return { copy, toasts };
}

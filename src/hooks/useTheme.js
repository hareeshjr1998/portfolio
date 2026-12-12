import { useState, useEffect } from 'react';

/**
 * Persist and toggle light/dark portfolio theme in localStorage.
 */
export function useTheme() {
    const [darkMode, setDarkMode] = useState(() => {
        try {
            return localStorage.getItem('theme') !== 'light';
        } catch {
            return true;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('theme', darkMode ? 'dark' : 'light');
        } catch {
            // Ignore storage errors in restricted browsing contexts
        }
    }, [darkMode]);

    return [darkMode, setDarkMode];
}

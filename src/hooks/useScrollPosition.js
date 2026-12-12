import { useState, useEffect } from 'react';

/**
 * Track window scroll Y position throttled via requestAnimationFrame.
 */
export function useScrollPosition() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        let ticking = false;

        const updatePosition = () => {
            setScrollY(window.scrollY || window.pageYOffset || 0);
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updatePosition);
                ticking = true;
            }
        };

        updatePosition();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return scrollY;
}

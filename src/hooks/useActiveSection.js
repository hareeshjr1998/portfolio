import { useState, useEffect } from 'react';

/**
 * Track the currently visible page section using IntersectionObserver.
 */
export function useActiveSection(sectionIds, defaultId = 'hero') {
    const [activeSection, setActiveSection] = useState(defaultId);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
            return undefined;
        }

        const ratios = new Map();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
                });

                let bestId = null;
                let bestRatio = 0;

                sectionIds.forEach((id) => {
                    const ratio = ratios.get(id) || 0;
                    if (ratio > bestRatio) {
                        bestRatio = ratio;
                        bestId = id;
                    }
                });

                if (bestId) {
                    setActiveSection(bestId);
                }
            },
            {
                rootMargin: '-25% 0px -45% 0px',
                threshold: [0.1, 0.25, 0.5, 0.75],
            }
        );

        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        elements.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
        };
    }, [sectionIds]);

    return activeSection;
}

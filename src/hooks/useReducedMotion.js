import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

/**
 * Returns true when the user prefers reduced motion via OS/browser settings.
 */
export function useReducedMotion() {
    return Boolean(useFramerReducedMotion());
}

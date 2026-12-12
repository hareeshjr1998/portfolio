import {
    fadeIn,
    fadeUp,
    fadeDown,
    fadeLeft,
    fadeRight,
    scaleIn,
    slideIn,
} from './animationVariants';
import { ANIMATION_EASE } from './animationConfig';

const VARIANT_MAP = {
    fadeIn,
    fadeUp,
    fadeDown,
    fadeLeft,
    fadeRight,
    scaleIn,
    slideIn,
};

/**
 * Retrieve a named animation variant with optional delay override.
 */
export function getRevealVariant(name = 'fadeUp', delay = 0) {
    const base = VARIANT_MAP[name] || fadeUp;
    if (!delay) return base;

    return {
        hidden: base.hidden,
        visible: {
            ...base.visible,
            transition: {
                ...(base.visible.transition || { duration: 0.55, ease: ANIMATION_EASE }),
                delay,
            },
        },
    };
}

/**
 * Create a custom stagger container variant with configurable timing.
 */
export function createStaggerVariant(staggerChildren = 0.08, delayChildren = 0.05) {
    return {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren,
                delayChildren,
            },
        },
    };
}

/**
 * Split text into character tokens while preserving spaces for accessible rendering.
 */
export function splitTextCharacters(text = '') {
    return Array.from(String(text)).map((char, index) => ({
        id: `${char}-${index}`,
        char: char === ' ' ? '\u00A0' : char,
    }));
}

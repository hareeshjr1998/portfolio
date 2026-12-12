import { ANIMATION_EASE } from './animationConfig';

export const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.55, ease: ANIMATION_EASE },
    },
};

export const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: ANIMATION_EASE },
    },
};

export const fadeDown = {
    hidden: { opacity: 0, y: -24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: ANIMATION_EASE },
    },
};

export const fadeLeft = {
    hidden: { opacity: 0, x: 32 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: ANIMATION_EASE },
    },
};

export const fadeRight = {
    hidden: { opacity: 0, x: -32 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: ANIMATION_EASE },
    },
};

export const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.55, ease: ANIMATION_EASE },
    },
};

export const slideIn = {
    hidden: { opacity: 0, y: '100%' },
    visible: {
        opacity: 1,
        y: '0%',
        transition: { duration: 0.55, ease: ANIMATION_EASE },
    },
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.06,
        },
    },
};

export const staggerItem = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: ANIMATION_EASE },
    },
};

export const textReveal = {
    hidden: { opacity: 0, y: '105%', rotateX: 25 },
    visible: {
        opacity: 1,
        y: '0%',
        rotateX: 0,
        transition: { duration: 0.5, ease: ANIMATION_EASE },
    },
};

export const floatingAnimation = {
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
};

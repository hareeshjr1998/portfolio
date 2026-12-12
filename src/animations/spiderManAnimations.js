import { ANIMATION_EASE, SPRING_GENTLE, SPRING_SNAPPY } from './animationConfig';

export const spiderSwingEntrance = {
    hidden: { opacity: 0, x: 110, y: -120, rotate: -26, scale: 0.85 },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        transition: {
            duration: 0.9,
            ease: ANIMATION_EASE,
        },
    },
    exit: {
        opacity: 0,
        x: 120,
        y: 110,
        rotate: 22,
        scale: 0.85,
        transition: { duration: 0.55, ease: ANIMATION_EASE },
    },
};

export const spiderPoseTransitions = {
    hanging: {
        y: 0,
        rotate: 0,
        scale: 1,
        transition: SPRING_GENTLE,
    },
    landing: {
        y: 28,
        rotate: 0,
        scale: 1.03,
        transition: SPRING_SNAPPY,
    },
    shooting: {
        y: 10,
        rotate: -5,
        scale: 1.04,
        transition: SPRING_SNAPPY,
    },
    swinging: {
        x: 36,
        y: 44,
        rotate: 16,
        scale: 0.96,
        transition: { duration: 0.55, ease: ANIMATION_EASE },
    },
};

export const speechBubbleVariant = {
    hidden: { opacity: 0, scale: 0.86, y: 14 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 0.55,
            delay: 0.35,
            ease: ANIMATION_EASE,
        },
    },
};

export const webStrandDraw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
        pathLength: 1,
        opacity: 1,
        transition: { duration: 0.7, ease: ANIMATION_EASE },
    },
};

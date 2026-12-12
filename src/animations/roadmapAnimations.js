import { ANIMATION_EASE, SPRING_SNAPPY } from './animationConfig';

export const roadmapContainerReveal = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: ANIMATION_EASE },
    },
};

export const checkpointVariant = {
    hidden: { opacity: 0, scale: 0.72 },
    visible: (index = 0) => ({
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.42,
            delay: Math.min(index * 0.04, 0.5),
            ease: ANIMATION_EASE,
        },
    }),
};

export const roadmapPopupVariant = {
    hidden: { opacity: 0, y: 18, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: SPRING_SNAPPY,
    },
    exit: {
        opacity: 0,
        y: 12,
        scale: 0.97,
        transition: { duration: 0.2, ease: ANIMATION_EASE },
    },
};

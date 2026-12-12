import { motion } from 'framer-motion';
import { VIEWPORT_ONCE } from '../../animations/animationConfig';
import { getRevealVariant } from '../../animations/animationUtils';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Viewport-triggered scroll reveal wrapper with reduced-motion support.
 */
export default function ScrollReveal({
    children,
    variant = 'fadeUp',
    delay = 0,
    className = '',
    viewport = VIEWPORT_ONCE,
    as = 'div',
}) {
    const reducedMotion = useReducedMotion();
    const MotionTag = motion[as] || motion.div;

    if (reducedMotion) {
        const StaticTag = as;
        return <StaticTag className={className}>{children}</StaticTag>;
    }

    return (
        <MotionTag
            variants={getRevealVariant(variant, delay)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className={className}
        >
            {children}
        </MotionTag>
    );
}

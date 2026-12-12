import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle 3D perspective tilt card for fine-pointer desktop interactions.
 */
export default function TiltCard({
    children,
    className = '',
    maxTilt = 5,
    scaleOnHover = 1.015,
}) {
    const reducedMotion = useReducedMotion();
    const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
    const interactive = hasFinePointer && !reducedMotion;

    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
    const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

    const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
    const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

    const handleMouseMove = (event) => {
        if (!interactive) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        mouseX.set((event.clientX - rect.left) / rect.width);
        mouseY.set((event.clientY - rect.top) / rect.height);
    };

    const handleMouseLeave = () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={interactive ? { scale: scaleOnHover, y: -4 } : undefined}
            style={
                interactive
                    ? {
                          rotateX,
                          rotateY,
                          transformPerspective: 900,
                      }
                    : undefined
            }
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

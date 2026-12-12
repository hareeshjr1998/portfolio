import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Desktop-only subtle custom cursor follower with interactive hover expansion.
 */
export default function CustomCursor({ darkMode }) {
    const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const reducedMotion = useReducedMotion();
    const enabled = hasFinePointer && isDesktop && !reducedMotion;

    const [visible, setVisible] = useState(false);
    const [hoveringInteractive, setHoveringInteractive] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
    const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

    useEffect(() => {
        if (!enabled) return undefined;

        const handleMouseMove = (event) => {
            cursorX.set(event.clientX);
            cursorY.set(event.clientY);
            setVisible(true);

            const target = event.target;
            const isInteractive = Boolean(
                target instanceof Element &&
                    target.closest('a, button, input, textarea, [data-cursor="interactive"]')
            );
            setHoveringInteractive(isInteractive);
        };

        const handleMouseLeave = () => setVisible(false);

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [enabled, cursorX, cursorY]);

    if (!enabled) {
        return null;
    }

    return (
        <motion.div
            aria-hidden="true"
            style={{
                x: ringX,
                y: ringY,
                translateX: '-50%',
                translateY: '-50%',
            }}
            animate={{
                opacity: visible ? 1 : 0,
                scale: hoveringInteractive ? 1.65 : 1,
            }}
            transition={{ duration: 0.18 }}
            className={`fixed top-0 left-0 z-[70] pointer-events-none rounded-full border transition-colors duration-200 ${
                hoveringInteractive
                    ? 'w-9 h-9 border-red-500 bg-red-600/15'
                    : darkMode
                        ? 'w-7 h-7 border-red-500/60 bg-red-600/5'
                        : 'w-7 h-7 border-red-600/50 bg-red-600/5'
            }`}
        />
    );
}

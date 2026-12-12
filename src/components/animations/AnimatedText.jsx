import { motion } from 'framer-motion';
import { createStaggerVariant, splitTextCharacters } from '../../animations/animationUtils';
import { textReveal } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Letter-by-letter or word-level animated heading reveal with reduced-motion fallback.
 */
export default function AnimatedText({
    text,
    as: Component = 'span',
    className = '',
    stagger = 0.045,
    delay = 0.1,
}) {
    const reducedMotion = useReducedMotion();
    const characters = splitTextCharacters(text);

    if (reducedMotion) {
        return <Component className={className}>{text}</Component>;
    }

    return (
        <Component className={className} aria-label={text}>
            <motion.span
                aria-hidden="true"
                className="inline-flex flex-wrap justify-center lg:justify-start"
                variants={createStaggerVariant(stagger, delay)}
                initial="hidden"
                animate="visible"
            >
                {characters.map((item) => (
                    <span key={item.id} className="inline-block overflow-hidden align-bottom">
                        <motion.span
                            variants={textReveal}
                            className="inline-block will-change-transform"
                        >
                            {item.char}
                        </motion.span>
                    </span>
                ))}
            </motion.span>
        </Component>
    );
}

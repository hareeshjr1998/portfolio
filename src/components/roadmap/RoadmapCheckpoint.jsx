import { motion } from 'framer-motion';
import RoadmapIcon from './RoadmapIcons';
import { checkpointVariant } from '../../animations/roadmapAnimations';
import { ROADMAP_STATUS } from '../../data/developerJourney';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function getStatusClasses(status, isActive) {
    if (isActive) {
        return {
            ring: 'border-red-500 bg-[#180a0d] text-white shadow-[0_0_28px_rgba(220,38,38,0.65)]',
            badge: 'bg-red-600 text-white border-red-400',
            pulse: 'border-red-500/70',
        };
    }

    switch (status) {
        case ROADMAP_STATUS.COMPLETED:
            return {
                ring: 'border-emerald-400/80 bg-[#0b1915] text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.28)] hover:border-emerald-300',
                badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
                pulse: 'border-emerald-400/50',
            };
        case ROADMAP_STATUS.LEARNING:
            return {
                ring: 'border-amber-400/85 bg-[#1b1408] text-amber-300 shadow-[0_0_18px_rgba(245,158,11,0.28)] hover:border-amber-300',
                badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
                pulse: 'border-amber-400/55',
            };
        case ROADMAP_STATUS.UPCOMING:
        default:
            return {
                ring: 'border-indigo-400/55 bg-[#111322] text-indigo-300 shadow-[0_0_14px_rgba(99,102,241,0.2)] hover:border-indigo-300',
                badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/35',
                pulse: 'border-indigo-400/35',
            };
    }
}

export default function RoadmapCheckpoint({
    item,
    index,
    point,
    isActive,
    onSelect,
}) {
    const reducedMotion = useReducedMotion();
    const styles = getStatusClasses(item.status, isActive);
    const labelAbove = point.y > 172;

    return (
        <motion.div
            custom={index}
            variants={reducedMotion ? undefined : checkpointVariant}
            initial={reducedMotion ? false : 'hidden'}
            whileInView={reducedMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.1 }}
            style={{
                left: `${point.x}px`,
                top: `${point.y}px`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
        >
            <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Level ${item.level}: ${item.title} (${item.status})`}
                className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
            >
                {/* Pulsing Beacon Ring for active or learning nodes */}
                {(isActive || item.status === ROADMAP_STATUS.LEARNING) && !reducedMotion && (
                    <span
                        aria-hidden="true"
                        className={`checkpoint-pulse-ring absolute -inset-2 rounded-full border-2 ${styles.pulse} pointer-events-none`}
                    />
                )}

                {/* Main Glowing Circular Checkpoint */}
                <motion.div
                    whileHover={reducedMotion ? undefined : { scale: 1.12 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isActive ? 'scale-110' : ''
                    } ${styles.ring}`}
                >
                    <RoadmapIcon name={item.icon} className="w-6 h-6 sm:w-7 sm:h-7" />

                    {/* Level Badge */}
                    <span
                        className={`absolute -top-2.5 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-black tracking-wider border ${styles.badge}`}
                    >
                        L{String(item.level).padStart(2, '0')}
                    </span>

                    {/* Completed Check Dot */}
                    {item.status === ROADMAP_STATUS.COMPLETED && (
                        <span
                            aria-hidden="true"
                            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-black flex items-center justify-center text-[10px] font-black shadow"
                        >
                            ✓
                        </span>
                    )}
                </motion.div>

                {/* Alternating Level Label */}
                <div
                    className={`absolute w-40 text-center pointer-events-none transition-all duration-200 ${
                        labelAbove ? '-top-16' : 'top-[72px]'
                    }`}
                >
                    <span
                        className={`block text-[10px] font-mono uppercase tracking-wider ${
                            isActive ? 'text-red-400 font-bold' : 'text-neutral-400'
                        }`}
                    >
                        Level {item.level}
                    </span>
                    <span
                        className={`block text-xs font-extrabold leading-tight mt-0.5 ${
                            isActive
                                ? 'text-white'
                                : 'text-neutral-300 group-hover:text-white'
                        }`}
                    >
                        {item.title}
                    </span>
                </div>
            </button>
        </motion.div>
    );
}

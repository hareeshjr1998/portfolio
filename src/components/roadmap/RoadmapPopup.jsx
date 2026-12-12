import { AnimatePresence, motion } from 'framer-motion';
import RoadmapIcon from './RoadmapIcons';
import { roadmapPopupVariant } from '../../animations/roadmapAnimations';
import { ROADMAP_STATUS } from '../../data/developerJourney';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function getStatusBadgeClass(status) {
    switch (status) {
        case ROADMAP_STATUS.COMPLETED:
            return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300';
        case ROADMAP_STATUS.LEARNING:
            return 'bg-amber-500/15 border-amber-500/40 text-amber-300';
        case ROADMAP_STATUS.UPCOMING:
        default:
            return 'bg-indigo-500/15 border-indigo-400/40 text-indigo-300';
    }
}

export default function RoadmapPopup({
    item,
    index,
    total,
    onPrev,
    onNext,
}) {
    const reducedMotion = useReducedMotion();

    if (!item) return null;

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={item.id}
                variants={reducedMotion ? undefined : roadmapPopupVariant}
                initial={reducedMotion ? false : 'hidden'}
                animate="visible"
                exit={reducedMotion ? undefined : 'exit'}
                className="rounded-2xl border border-neutral-800 bg-[#0d0f17]/95 p-5 sm:p-6 md:p-7 shadow-2xl shadow-black/60"
            >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-5 border-b border-neutral-800">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/40 text-red-400 flex items-center justify-center shrink-0">
                            <RoadmapIcon name={item.icon} className="w-6 h-6" />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="text-[11px] font-mono font-black tracking-widest uppercase text-red-400">
                                    LEVEL {String(item.level).padStart(2, '0')} // {item.realm}
                                </span>
                                <span
                                    className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(
                                        item.status
                                    )}`}
                                >
                                    {item.status}
                                </span>
                            </div>

                            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                                {item.title}
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 self-start">
                        <button
                            type="button"
                            onClick={onPrev}
                            disabled={index === 0}
                            className="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-900 text-xs font-mono font-bold text-neutral-200 hover:border-red-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                        >
                            ← Prev
                        </button>
                        <button
                            type="button"
                            onClick={onNext}
                            disabled={index === total - 1}
                            className="px-3 py-1.5 rounded-lg border border-red-600/60 bg-red-600/20 text-xs font-mono font-bold text-white hover:bg-red-600 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                        >
                            Next →
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
                    <div className="lg:col-span-7 space-y-4">
                        <p className="text-sm text-neutral-300 leading-relaxed">
                            {item.description}
                        </p>

                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 block mb-2">
                                Learning Milestones
                            </span>
                            <ul className="space-y-2">
                                {item.milestones.map((milestone) => (
                                    <li
                                        key={milestone}
                                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                                        <span>{milestone}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 block mb-2.5">
                            Technologies &amp; Concepts ({item.technologies.length})
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                            {item.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border border-neutral-800 bg-neutral-900/90 text-neutral-200 hover:border-red-500/40 transition-colors"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

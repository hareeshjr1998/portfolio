import { ROADMAP_STATUS } from '../../data/developerJourney';

export default function RoadmapControls({
    activeIndex,
    total,
    isPlaying,
    isPausedByEnv,
    onTogglePlay,
    onRestart,
    onPrev,
    onNext,
}) {
    const progressPct = total > 0 ? Math.round(((activeIndex + 1) / total) * 100) : 0;

    return (
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-4 rounded-2xl border border-neutral-800 bg-[#0d0f17]/90">
            {/* Playback & Step Controls */}
            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    onClick={onTogglePlay}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        isPlaying
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 hover:bg-amber-500/30'
                            : 'bg-red-600 border-red-500 text-white hover:bg-red-700'
                    }`}
                >
                    {isPlaying ? 'Pause' : isPausedByEnv ? 'Resume' : 'Auto Play'}
                </button>

                <button
                    type="button"
                    onClick={onRestart}
                    className="px-3 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider border border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-red-500/60 transition-colors cursor-pointer"
                >
                    Restart
                </button>

                <div className="flex items-center gap-1.5 ml-1">
                    <button
                        type="button"
                        onClick={onPrev}
                        disabled={activeIndex === 0}
                        aria-label="Previous roadmap level"
                        className="px-3 py-2 rounded-lg text-xs font-mono font-bold border border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-red-500/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                        ← Prev
                    </button>
                    <button
                        type="button"
                        onClick={onNext}
                        disabled={activeIndex >= total - 1}
                        aria-label="Next roadmap level"
                        className="px-3 py-2 rounded-lg text-xs font-mono font-bold border border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-red-500/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                        Next →
                    </button>
                </div>
            </div>

            {/* Status Legend & Progress */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        {ROADMAP_STATUS.COMPLETED}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-amber-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        {ROADMAP_STATUS.LEARNING}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-indigo-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                        {ROADMAP_STATUS.UPCOMING}
                    </span>
                </div>

                <div className="flex items-center gap-2.5 min-w-[135px]">
                    <span className="text-xs font-mono font-bold text-white">
                        {String(activeIndex + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
                    </span>
                    <div className="flex-1 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-emerald-400 via-red-500 to-amber-400 transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TERMINAL_SCRIPT = [
    { id: 'cmd', text: '$ hareesh --status', color: 'text-neutral-400', delay: 400 },
    { id: 'sys', text: '✓ System: Online [Production Ready]', color: 'text-emerald-400', delay: 1100 },
    { id: 'stack', text: '✓ Stack: Node.js • MongoDB • Redis • RabbitMQ', color: 'text-cyan-400', delay: 1800 },
    { id: 'role', text: '✓ Role: Backend Developer (3+ Years)', color: 'text-emerald-400', delay: 2500 },
    { id: 'ready', text: '$ ready_for_opportunities: true', color: 'text-amber-400 font-bold', delay: 3200 },
];

export default function AnimatedTerminal({ darkMode }) {
    const reducedMotion = useReducedMotion();
    const [visibleCount, setVisibleCount] = useState(() => (reducedMotion ? TERMINAL_SCRIPT.length : 0));

    useEffect(() => {
        if (reducedMotion) {
            return undefined;
        }

        const timeouts = [];

        const scheduleCycle = (initialDelay = 0) => {
            if (initialDelay > 0) {
                timeouts.push(
                    setTimeout(() => {
                        setVisibleCount(0);
                    }, initialDelay)
                );
            }

            TERMINAL_SCRIPT.forEach((item, index) => {
                const timeout = setTimeout(() => {
                    setVisibleCount(index + 1);
                }, initialDelay + item.delay);
                timeouts.push(timeout);
            });
        };

        scheduleCycle(0);

        const loopInterval = setInterval(() => {
            scheduleCycle(50);
        }, 8500);

        return () => {
            timeouts.forEach(clearTimeout);
            clearInterval(loopInterval);
        };
    }, [reducedMotion]);

    const visibleLines = reducedMotion
        ? TERMINAL_SCRIPT
        : TERMINAL_SCRIPT.slice(0, visibleCount);

    return (
        <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`w-full max-w-sm p-4 sm:p-5 rounded-2xl font-mono text-[11px] sm:text-xs border shadow-2xl backdrop-blur-md transition-all duration-300 ${
                darkMode
                    ? 'bg-[#0e0e12]/95 text-white border-neutral-800 shadow-red-950/20'
                    : 'bg-neutral-900 text-white border-neutral-800 shadow-xl'
            }`}
        >
            {/* Header controls */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5 mb-3">
                <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 inline-block shadow-sm shadow-red-500/50" />
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-sm shadow-amber-500/50" />
                    <span className="w-3 h-3 rounded-full bg-green-500 inline-block shadow-sm shadow-green-500/50" />
                </div>
                <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-widest">
                    node-runtime
                </span>
            </div>

            {/* Terminal Animated Feed */}
            <div className="space-y-1.5 min-h-[105px] break-words">
                {visibleLines.map((line) => (
                    <motion.p
                        key={line.id}
                        initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={line.color}
                    >
                        {line.text}
                    </motion.p>
                ))}

                <span
                    aria-hidden="true"
                    className={`inline-block w-2 h-4 bg-red-500 ml-1 align-middle ${
                        reducedMotion ? '' : 'animate-pulse'
                    }`}
                />
            </div>
        </motion.div>
    );
}

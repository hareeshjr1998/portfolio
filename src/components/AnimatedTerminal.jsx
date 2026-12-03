import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedTerminal({ darkMode }) {
    const [lines, setLines] = useState([]);
    const fullScript = [
        { text: '$ hareesh --status', color: 'text-neutral-400', delay: 400 },
        { text: '✓ System: Online [Production Ready]', color: 'text-emerald-400', delay: 1100 },
        { text: '✓ Stack: Node.js • MongoDB • Redis • RabbitMQ', color: 'text-cyan-400', delay: 1800 },
        { text: '✓ Role: Backend Developer (3+ Years)', color: 'text-emerald-400', delay: 2500 },
        { text: '$ ready_for_opportunities: true', color: 'text-amber-400 font-bold', delay: 3200 },
    ];

    useEffect(() => {
        let timeouts = [];
        setLines([]);

        fullScript.forEach((item, index) => {
            const timeout = setTimeout(() => {
                setLines((prev) => [...prev, item]);
            }, item.delay);
            timeouts.push(timeout);
        });

        // Loop typewriter animation every 8 seconds
        const loopInterval = setInterval(() => {
            setLines([]);
            fullScript.forEach((item) => {
                const timeout = setTimeout(() => {
                    setLines((prev) => [...prev, item]);
                }, item.delay);
                timeouts.push(timeout);
            });
        }, 8500);

        return () => {
            timeouts.forEach(clearTimeout);
            clearInterval(loopInterval);
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`w-full max-w-sm p-4 sm:p-5 rounded-2xl font-mono text-[11px] sm:text-xs border shadow-2xl backdrop-blur-md transition-all duration-300 ${darkMode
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

                </span>
            </div>

            {/* Terminal Animated Feed */}
            <div className="space-y-1.5 min-h-[96px] sm:min-h-[105px] break-words">
                {lines.map((line, idx) => (
                    <motion.p
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={line.color}
                    >
                        {line.text}
                    </motion.p>
                ))}

                {/* Blinking Cursor */}
                <span className="inline-block w-2 h-4 bg-red-500 ml-1 animate-pulse align-middle" />
            </div>
        </motion.div>
    );
}
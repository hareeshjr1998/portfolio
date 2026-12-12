import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import heroLogo from '../../assets/hlogo.png';
import { NAV_LINKS, SECTION_IDS } from '../../constants/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ANIMATION_EASE, SPRING_SNAPPY } from '../../animations/animationConfig';

export default function Navbar({ darkMode, setDarkMode }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const scrollY = useScrollPosition();
    const activeSection = useActiveSection(SECTION_IDS, 'hero');
    const reducedMotion = useReducedMotion();
    const isScrolled = scrollY > 24;

    const baseLinkColor = darkMode
        ? 'text-neutral-400 hover:text-white'
        : 'text-neutral-700 hover:text-neutral-950';

    const headerClasses = isScrolled
        ? darkMode
            ? 'bg-[#0a0a0c]/95 border-neutral-800/90 shadow-lg shadow-black/30'
            : 'bg-[#f8f6f2]/95 border-neutral-200/90 shadow-md shadow-neutral-900/5'
        : darkMode
            ? 'bg-[#0a0a0c]/75 border-neutral-800/50'
            : 'bg-[#f8f6f2]/75 border-neutral-200/60';

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b ${headerClasses}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                {/* Left: Navbar Logo */}
                <motion.a
                    href="#hero"
                    onClick={() => setMenuOpen(false)}
                    whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    className="flex items-center gap-3 shrink-0"
                >
                    <img
                        src={heroLogo}
                        alt="Hareesh Logo"
                        className="h-8 md:h-10 w-auto object-contain"
                    />
                </motion.a>

                {/* Right: Desktop Links + Theme Toggle + Mobile Menu Button */}
                <div className="flex items-center gap-2.5 sm:gap-4 md:gap-5">
                    <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5 lg:gap-2.5">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    aria-current={isActive ? 'location' : undefined}
                                    className={`group relative px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                                        isActive
                                            ? darkMode
                                                ? 'text-white'
                                                : 'text-red-600'
                                            : baseLinkColor
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            transition={SPRING_SNAPPY}
                                            className={`absolute inset-0 rounded-lg border -z-10 ${
                                                darkMode
                                                    ? 'bg-red-600/15 border-red-600/40'
                                                    : 'bg-red-50 border-red-200'
                                            }`}
                                        />
                                    )}
                                    <span>{link.label}</span>

                                    {/* Animated Spider-Web Underline */}
                                    <svg
                                        viewBox="0 0 80 8"
                                        aria-hidden="true"
                                        className={`absolute left-2 right-2 -bottom-0.5 h-2 w-[calc(100%-16px)] text-red-600 origin-left transition-transform duration-300 ${
                                            isActive
                                                ? 'scale-x-100'
                                                : 'scale-x-0 group-hover:scale-x-100'
                                        }`}
                                        preserveAspectRatio="none"
                                    >
                                        <path
                                            d="M 0 4 Q 20 1 40 4 Q 60 7 80 4"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        />
                                        <circle cx="40" cy="4" r="2.2" fill="currentColor" />
                                    </svg>
                                </a>
                            );
                        })}
                    </nav>

                    {/* Dark / Light Mode Toggle Button */}
                    <motion.button
                        type="button"
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle Theme"
                        whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                        className={`px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-lg border text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer ${
                            darkMode
                                ? 'border-neutral-700 bg-neutral-900/80 text-yellow-400 hover:border-neutral-500'
                                : 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100'
                        }`}
                    >
                        <span aria-hidden="true">{darkMode ? '☀️' : '🌙'}</span>
                        <span className="tracking-wider">{darkMode ? 'LIGHT' : 'DARK'}</span>
                    </motion.button>

                    {/* Mobile Hamburger Toggle */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        className={`md:hidden p-2 min-w-[38px] min-h-[38px] rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                            darkMode
                                ? 'border-neutral-700 bg-neutral-900/80 text-neutral-200 hover:border-neutral-500'
                                : 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100'
                        }`}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        aria-label="Mobile navigation"
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: ANIMATION_EASE }}
                        className={`md:hidden overflow-hidden border-t ${
                            darkMode ? 'bg-[#0a0a0c]/95 border-neutral-800' : 'bg-[#f8f6f2]/95 border-neutral-200'
                        }`}
                    >
                        <div className="px-4 py-3 space-y-1">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`block px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                                            isActive
                                                ? darkMode
                                                    ? 'bg-red-600/15 text-red-400 border border-red-600/30'
                                                    : 'bg-red-50 text-red-600 border border-red-200'
                                                : darkMode
                                                    ? 'text-neutral-300 hover:bg-neutral-900 hover:text-red-400'
                                                    : 'text-neutral-700 hover:bg-neutral-200/60 hover:text-red-600'
                                        }`}
                                    >
                                        {link.label}
                                    </a>
                                );
                            })}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}

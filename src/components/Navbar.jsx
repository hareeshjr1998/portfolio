import React, { useState } from 'react';
import heroLogo from '../assets/hlogo.png';

const NAV_LINKS = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar({ darkMode, setDarkMode }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const linkClass = `text-xs font-bold uppercase tracking-wider transition-colors ${
        darkMode ? 'text-neutral-400 hover:text-red-500' : 'text-neutral-700 hover:text-red-600'
    }`;

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 backdrop-blur-md border-b ${darkMode ? 'bg-[#0a0a0c]/85 border-neutral-800' : 'bg-[#f8f6f2]/85 border-neutral-200'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

                {/* Left: Navbar Logo */}
                <a href="#hero" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 shrink-0">
                    <img
                        src={heroLogo}
                        alt="Hareesh Logo"
                        className="h-8 md:h-10 w-auto object-contain"
                    />
                </a>

                {/* Right: Desktop Links + Theme Toggle + Mobile Menu Button */}
                <div className="flex items-center gap-2.5 sm:gap-4 md:gap-7">
                    <nav className="hidden md:flex items-center gap-6 lg:gap-7">
                        {NAV_LINKS.map((link) => (
                            <a key={link.href} href={link.href} className={linkClass}>
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Dark / Light Mode Toggle Button */}
                    <button
                        type="button"
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle Theme"
                        className={`px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-lg border text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer ${
                            darkMode
                                ? 'border-neutral-700 bg-neutral-900/80 text-yellow-400 hover:border-neutral-500'
                                : 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100'
                        }`}
                    >
                        <span>{darkMode ? '☀️' : '🌙'}</span>
                        <span className="tracking-wider">{darkMode ? 'LIGHT' : 'DARK'}</span>
                    </button>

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
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
            {menuOpen && (
                <nav
                    aria-label="Mobile navigation"
                    className={`md:hidden border-t px-4 py-3 space-y-1 ${
                        darkMode ? 'bg-[#0a0a0c]/95 border-neutral-800' : 'bg-[#f8f6f2]/95 border-neutral-200'
                    }`}
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className={`block px-3 py-2.5 rounded-lg ${linkClass} ${
                                darkMode ? 'hover:bg-neutral-900' : 'hover:bg-neutral-200/60'
                            }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}

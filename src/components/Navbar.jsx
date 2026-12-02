import React from 'react';
import heroLogo from '../assets/hlogo.png';

export default function Navbar({ darkMode, setDarkMode }) {
    const linkClass = `text-xs font-bold uppercase tracking-wider transition-colors ${
        darkMode ? 'text-neutral-400 hover:text-red-500' : 'text-neutral-700 hover:text-red-600'
    }`;

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 backdrop-blur-md border-b ${darkMode ? 'bg-[#0a0a0c]/80 border-neutral-800' : 'bg-[#f8f6f2]/80 border-neutral-200'
            }`}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Left: Navbar Logo */}
                <a href="#hero" className="flex items-center gap-3">
                    <img
                        src={heroLogo}
                        alt="Hareesh Logo"
                        className="h-8 md:h-10 w-auto object-contain"
                    />
                </a>

                {/* Right: Navigation Links + Theme Toggle */}
                <nav className="flex items-center gap-4 md:gap-7">
                    <a href="#about" className={linkClass}>About</a>
                    <a href="#skills" className={linkClass}>Skills</a>
                    <a href="#experience" className={linkClass}>Experience</a>
                    <a href="#projects" className={linkClass}>Projects</a>
                    <a href="#contact" className={linkClass}>Contact</a>

                    {/* Dark / Light Mode Toggle Button */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle Theme"
                        className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer ${
                            darkMode
                                ? 'border-neutral-700 bg-neutral-900/80 text-yellow-400 hover:border-neutral-500'
                                : 'border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100'
                        }`}
                    >
                        <span>{darkMode ? '☀️' : '🌙'}</span>
                        <span className="tracking-wider">{darkMode ? 'LIGHT' : 'DARK'}</span>
                    </button>
                </nav>

            </div>
        </header>
    );
}

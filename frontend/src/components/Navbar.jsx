// 

import React from 'react';

export default function Navbar({ darkMode, setDarkMode }) {
    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0c]/85 border-neutral-800' : 'bg-[#f8f6f2]/85 border-neutral-200'
            } backdrop-blur-md border-b`}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Brand */}
                <a href="#hero" className={`font-black text-xl tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                    <span className="text-red-600">.</span>PORTFOLIO
                </a>

                {/* Links & Theme Toggle */}
                <div className="flex items-center space-x-6 md:space-x-8">
                    <nav className={`flex items-center space-x-6 text-xs font-bold uppercase tracking-widest ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                        }`}>
                        <a href="#about" className="hover:text-red-600 transition-colors">About</a>
                        <a href="#skills" className="hover:text-red-600 transition-colors">Skills</a>
                        <a href="#projects" className="hover:text-red-600 transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
                    </nav>

                    {/* Theme Toggle Button */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle Theme"
                        className={`p-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${darkMode
                                ? 'bg-neutral-900 border-neutral-700 text-amber-400 hover:bg-neutral-800'
                                : 'bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 shadow-sm'
                            }`}
                    >
                        {darkMode ? '☀️ LIGHT' : '🌙 DARK'}
                    </button>
                </div>

            </div>
        </header>
    );
}
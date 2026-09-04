// // 

// import React from 'react';

// export default function Navbar({ darkMode, setDarkMode }) {
//     return (
//         <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0c]/85 border-neutral-800' : 'bg-[#f8f6f2]/85 border-neutral-200'
//             } backdrop-blur-md border-b`}>
//             <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//                 {/* Brand
//                 <a href="#hero" className={`font-black text-xl tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
//                     <span className="text-red-600">.</span>PORTFOLIO
//                 </a> */}
//                 <a href="/" className="logo">
//                     <img src="/logo.svg" alt="Portfolio Logo" />
//                 </a>

//                 {/* Links & Theme Toggle */}
//                 <div className="flex items-center space-x-6 md:space-x-8">
//                     <nav className={`flex items-center space-x-6 text-xs font-bold uppercase tracking-widest ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
//                         }`}>
//                         <a href="#about" className="hover:text-red-600 transition-colors">About</a>
//                         <a href="#skills" className="hover:text-red-600 transition-colors">Skills</a>
//                         <a href="#projects" className="hover:text-red-600 transition-colors">Projects</a>
//                         <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
//                     </nav>

//                     {/* Theme Toggle Button */}
//                     <button
//                         onClick={() => setDarkMode(!darkMode)}
//                         aria-label="Toggle Theme"
//                         className={`p-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${darkMode
//                             ? 'bg-neutral-900 border-neutral-700 text-amber-400 hover:bg-neutral-800'
//                             : 'bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 shadow-sm'
//                             }`}
//                     >
//                         {darkMode ? '☀️ LIGHT' : '🌙 DARK'}
//                     </button>
//                 </div>

//             </div>
//         </header>
//     );
// }

import React from 'react';
import heroLogo from '../assets/hlogo.png'; // or '/hlogo.png'

export default function Navbar({ darkMode, setDarkMode }) {
    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 backdrop-blur-md border-b ${darkMode ? 'bg-[#0a0a0c]/80 border-neutral-800' : 'bg-[#f8f6f2]/80 border-neutral-200'
            }`}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Left: Navbar Logo (properly sized and aligned) */}
                <a href="#hero" className="flex items-center gap-3">
                    <img
                        src={heroLogo}
                        alt="Logo"
                        className="h-8 md:h-10 w-auto object-contain"
                    />
                </a>

                {/* Right: Navigation Links + Theme Toggle */}
                <nav className="flex items-center gap-6 md:gap-8">
                    <a
                        href="#about"
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-red-500 transition-colors"
                    >
                        About
                    </a>
                    <a
                        href="#skills"
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-red-500 transition-colors"
                    >
                        Skills
                    </a>
                    <a
                        href="#projects"
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-red-500 transition-colors"
                    >
                        Projects
                    </a>
                    <a
                        href="#contact"
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-red-500 transition-colors"
                    >
                        Contact
                    </a>

                    {/* Dark / Light Mode Toggle Button */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-900/60 text-yellow-400 text-xs font-bold flex items-center gap-1.5 shadow-sm hover:border-neutral-500 transition-all cursor-pointer"
                    >
                        <span>☀️</span>
                        <span className="text-white tracking-wider">{darkMode ? 'LIGHT' : 'DARK'}</span>
                    </button>
                </nav>

            </div>
        </header>
    );
}
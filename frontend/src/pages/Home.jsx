// import React, { useState } from 'react';
// import { motion } from 'framer-motion';

// import { portfolioData } from '../data/portfolio.js';
// import profilePic from '../assets/hareeshjr.jpeg';

// import Hero3DCanvas from '../components/Hero3DCanvas.jsx';
// import Navbar from '../components/Navbar.jsx';
// import MarqueeBanner from '../components/MarqueeBanner.jsx';

// export default function Home() {
//     const [activeSkill, setActiveSkill] = useState(null);
//     const [form, setForm] = useState({ name: '', email: '', message: '' });
//     const [status, setStatus] = useState({ loading: false, msg: '' });

//     const handleFormSubmit = async (e) => {
//         e.preventDefault();
//         setStatus({ loading: true, msg: '' });
//         try {
//             const response = await fetch('http://localhost:5000/api/contact', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(form),
//             });
//             const data = await response.json();
//             if (response.ok) {
//                 setStatus({ loading: false, msg: 'Message sent successfully!' });
//                 setForm({ name: '', email: '', message: '' });
//             } else {
//                 setStatus({ loading: false, msg: data.error || 'Failed to submit.' });
//             }
//         } catch {
//             setStatus({ loading: false, msg: 'Backend service offline or unreachable.' });
//         }
//     };

//     return (
//         <div className="min-h-screen bg-[#f8f6f2] text-neutral-900">
//             <Navbar />

//             {/* Hero Section */}
//             <section id="hero" className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex items-center">
//                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-center">

//                     {/* Left Column: Heading & Introduction */}
//                     <div className="lg:col-span-7 space-y-6">
//                         <p className="text-xs font-black tracking-widest text-red-600 uppercase">
//                             {portfolioData.profile.tagline}
//                         </p>

//                         <h1
//                             className="text-6xl md:text-8xl font-black tracking-tight leading-none text-neutral-950 uppercase layered-text"
//                             data-text={portfolioData.profile.name}
//                         >
//                             {portfolioData.profile.name}
//                         </h1>

//                         <p className="text-base text-neutral-600 max-w-lg leading-relaxed pt-2">
//                             {portfolioData.profile.bioParagraph1}
//                         </p>

//                         <div className="flex flex-wrap gap-4 pt-4">
//                             <a
//                                 href="#projects"
//                                 className="px-8 py-3.5 bg-red-600 text-white font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all hover:-translate-y-0.5"
//                             >
//                                 Explore Projects
//                             </a>
//                             <a
//                                 href={portfolioData.profile.resumeLink}
//                                 download
//                                 className="px-8 py-3.5 bg-neutral-900 text-white font-bold text-xs tracking-wider uppercase rounded hover:bg-black transition-all hover:-translate-y-0.5"
//                             >
//                                 Download Resume
//                             </a>
//                         </div>
//                     </div>

//                     {/* Right Column: 3D Canvas + Terminal Card */}
//                     <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">
//                         <Hero3DCanvas />

//                         <div className="w-full max-w-xs p-5 rounded-2xl bg-neutral-900 text-white font-mono text-xs border border-neutral-800 shadow-2xl space-y-2">
//                             <div className="flex gap-2 mb-2">
//                                 <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
//                                 <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
//                                 <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
//                             </div>
//                             <p className="text-neutral-400">$ hareesh --status</p>
//                             <p className="text-green-400">✓ System: Online</p>
//                             <p className="text-green-400">✓ Role: Backend & Deployer</p>
//                             <p className="text-neutral-400">$ ready_for_interviews: true</p>
//                         </div>
//                     </div>

//                 </div>
//             </section>

//             {/* Marquee Banner */}
//             <MarqueeBanner items={portfolioData.ticker} />

//             {/* About Section */}
//             <section id="about" className="py-28 px-6 max-w-7xl mx-auto border-b border-neutral-200">
//                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

//                     <div className="lg:col-span-7 space-y-6">
//                         <div className="flex items-center gap-3">
//                             <span className="h-[2px] w-6 bg-red-600" />
//                             <span className="text-xs font-black tracking-widest text-red-600 uppercase">
//                                 {portfolioData.profile.aboutSubheading}
//                             </span>
//                         </div>

//                         <h2 className="text-4xl md:text-5xl font-black tracking-tight text-neutral-900 uppercase">
//                             {portfolioData.profile.name}
//                         </h2>

//                         <p className="text-neutral-700 leading-relaxed text-base">
//                             {portfolioData.profile.bioParagraph1}
//                         </p>

//                         <p className="text-neutral-600 leading-relaxed text-sm">
//                             {portfolioData.profile.bioParagraph2}
//                         </p>
//                     </div>

//                     {/* Integrated Profile Picture */}
//                     <div className="lg:col-span-5 flex justify-center">
//                         <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-red-500 p-2 flex items-center justify-center">
//                             <div className="w-full h-full rounded-full overflow-hidden border border-neutral-300 bg-white">
//                                 <img
//                                     src={profilePic}
//                                     alt={portfolioData.profile.name}
//                                     className="w-full h-full object-cover object-center"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                 </div>
//             </section>

//             {/* Technical Skills Section */}
//             <section id="skills" className="py-28 px-6 max-w-6xl mx-auto">
//                 <div className="text-center mb-16">
//                     <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
//                         Arsenal & Expertise
//                     </span>
//                     <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase text-neutral-900">
//                         Technical Skills.
//                     </h2>
//                     <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {portfolioData.skills.map((skill, index) => {
//                         const isSelected = activeSkill === index;
//                         return (
//                             <motion.div
//                                 key={skill.name}
//                                 onClick={() => setActiveSkill(index)}
//                                 whileHover={{ scale: 1.01 }}
//                                 className={`cursor-pointer px-6 py-4 rounded-xl border flex items-center justify-between transition-all ${isSelected
//                                     ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/30'
//                                     : 'bg-white text-neutral-900 border-neutral-200 hover:border-red-300 shadow-sm'
//                                     }`}
//                             >
//                                 <div className="flex items-center gap-3">
//                                     <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-red-600'}`} />
//                                     <div>
//                                         <h3 className="font-black text-sm tracking-wide">{skill.name}</h3>
//                                         <p className={`text-[10px] tracking-wider font-semibold uppercase ${isSelected ? 'text-red-100' : 'text-neutral-400'}`}>
//                                             {skill.category}
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <span className={`text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded ${isSelected ? 'bg-black/20 text-white' : 'bg-neutral-100 text-neutral-500'
//                                     }`}>
//                                     {skill.level}
//                                 </span>
//                             </motion.div>
//                         );
//                     })}
//                 </div>
//             </section>

//             {/* Projects Section */}
//             <section id="projects" className="py-24 px-6 max-w-6xl mx-auto border-t border-neutral-200">
//                 <div className="text-center mb-16">
//                     <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Portfolio</span>
//                     <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase text-neutral-900">Featured Work</h2>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                     {portfolioData.projects.map((proj) => (
//                         <div key={proj.id} className="bg-white border border-neutral-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
//                             <div>
//                                 <h3 className="text-2xl font-black text-neutral-900 mb-2 uppercase">{proj.title}</h3>
//                                 <p className="text-neutral-600 text-sm leading-relaxed mb-6">{proj.description}</p>
//                             </div>
//                             <div>
//                                 <div className="flex flex-wrap gap-2 mb-6">
//                                     {proj.tags.map((tag) => (
//                                         <span key={tag} className="text-xs font-bold px-3 py-1 bg-neutral-100 border border-neutral-200 text-neutral-700 rounded-md">
//                                             {tag}
//                                         </span>
//                                     ))}
//                                 </div>
//                                 <a href={proj.github} target="_blank" rel="noreferrer" className="text-xs font-black text-red-600 hover:text-neutral-900 transition-colors uppercase tracking-wider">
//                                     View Source Code &rarr;
//                                 </a>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </section>

//             {/* Contact Section */}
//             <section id="contact" className="py-24 px-6 max-w-xl mx-auto border-t border-neutral-200">
//                 <div className="text-center mb-10">
//                     <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Get In Touch</span>
//                     <h2 className="text-3xl md:text-4xl font-black uppercase text-neutral-900">Send Message</h2>
//                 </div>

//                 <form onSubmit={handleFormSubmit} className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-4">
//                     <input
//                         type="text"
//                         required
//                         placeholder="YOUR NAME"
//                         value={form.name}
//                         onChange={(e) => setForm({ ...form, name: e.target.value })}
//                         className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-xs font-bold uppercase tracking-wider text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-red-600"
//                     />
//                     <input
//                         type="email"
//                         required
//                         placeholder="YOUR EMAIL"
//                         value={form.email}
//                         onChange={(e) => setForm({ ...form, email: e.target.value })}
//                         className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-xs font-bold uppercase tracking-wider text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-red-600"
//                     />
//                     <textarea
//                         rows="4"
//                         required
//                         placeholder="YOUR MESSAGE..."
//                         value={form.message}
//                         onChange={(e) => setForm({ ...form, message: e.target.value })}
//                         className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded text-xs font-bold uppercase tracking-wider text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-red-600 resize-none"
//                     />
//                     <button
//                         type="submit"
//                         disabled={status.loading}
//                         className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded transition-all shadow-md shadow-red-600/30 cursor-pointer disabled:opacity-50"
//                     >
//                         {status.loading ? 'Sending...' : 'Transmit Signal'}
//                     </button>
//                     {status.msg && (
//                         <p className="text-center text-xs font-bold text-red-600 mt-2">{status.msg}</p>
//                     )}
//                 </form>
//             </section>
//         </div>
//     );
// }
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { portfolioData } from '../data/portfolio.js';
import profilePic from '../assets/hareeshjr.jpeg';

import Background3DStream from '../components/Background3DStream';
import Hero3DCanvas from '../components/Hero3DCanvas';
import AnimatedTerminal from '../components/AnimatedTerminal';
import Navbar from '../components/Navbar';
import MarqueeBanner from '../components/MarqueeBanner';

export default function Home() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });

    const [activeSkill, setActiveSkill] = useState(null);
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ loading: false, msg: '' });

    useEffect(() => {
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    }, [darkMode]);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, msg: '' });
        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await response.json();
            if (response.ok) {
                setStatus({ loading: false, msg: 'Message sent successfully!' });
                setForm({ name: '', email: '', message: '' });
            } else {
                setStatus({ loading: false, msg: data.error || 'Failed to submit.' });
            }
        } catch {
            setStatus({ loading: false, msg: 'Backend service offline or unreachable.' });
        }
    };

    return (
        <div className={`relative min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-[#f8f6f2] text-neutral-900'
            } overflow-x-hidden selection:bg-red-600 selection:text-white`}>

            {/* 3D Dynamic Background Stream */}
            <Background3DStream darkMode={darkMode} />

            {/* Main Content Layer */}
            <div className="relative z-10">
                <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

                {/* 1. Hero Section (ONLY place for 3D Reactor + Terminal) */}
                <section id="hero" className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex items-center">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-center">

                        {/* Left Column: Title, Subtitle, CTA */}
                        <div className="lg:col-span-7 space-y-6">
                            <p className="text-xs font-black tracking-widest text-red-600 uppercase">
                                {portfolioData.profile.tagline}
                            </p>

                            <h1 className={`text-6xl md:text-8xl font-black tracking-tight leading-none uppercase hero-title-shadow ${darkMode ? 'text-white' : 'text-neutral-950'
                                }`}>
                                {portfolioData.profile.name}
                            </h1>

                            <p className={`text-base max-w-lg leading-relaxed pt-2 ${darkMode ? 'text-neutral-300' : 'text-neutral-600'
                                }`}>
                                {portfolioData.profile.bioParagraph1}
                            </p>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <a
                                    href="#projects"
                                    className="px-8 py-3.5 bg-red-600 text-white font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all hover:-translate-y-0.5"
                                >
                                    Explore Projects
                                </a>
                                <a
                                    href={portfolioData.profile.resumeLink}
                                    download
                                    className={`px-8 py-3.5 font-bold text-xs tracking-wider uppercase rounded transition-all hover:-translate-y-0.5 ${darkMode
                                            ? 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700'
                                            : 'bg-neutral-900 text-white hover:bg-black'
                                        }`}
                                >
                                    Download Resume
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Exactly ONE 3D Reactor + ONE Terminal */}
                        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
                            <Hero3DCanvas darkMode={darkMode} />
                            <AnimatedTerminal darkMode={darkMode} />
                        </div>

                    </div>
                </section>

                {/* Marquee Banner */}
                <MarqueeBanner items={portfolioData.ticker} />

                {/* 2. About Section (Profile Photo Only) */}
                <section id="about" className={`py-28 px-6 max-w-7xl mx-auto border-b ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    } backdrop-blur-[2px]`}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        <div className="lg:col-span-7 space-y-6">
                            <div className="flex items-center gap-3">
                                <span className="h-[2px] w-6 bg-red-600" />
                                <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                    {portfolioData.profile.aboutSubheading}
                                </span>
                            </div>

                            <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                                }`}>
                                {portfolioData.profile.name}
                            </h2>

                            <p className={`leading-relaxed text-base ${darkMode ? 'text-neutral-300' : 'text-neutral-700'
                                }`}>
                                {portfolioData.profile.bioParagraph1}
                            </p>

                            <p className={`leading-relaxed text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                }`}>
                                {portfolioData.profile.bioParagraph2}
                            </p>
                        </div>

                        <div className="lg:col-span-5 flex justify-center">
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-red-500 p-2 flex items-center justify-center">
                                <div className={`w-full h-full rounded-full overflow-hidden border ${darkMode ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white'
                                    }`}>
                                    <img
                                        src={profilePic}
                                        alt={portfolioData.profile.name}
                                        className="w-full h-full object-cover object-center"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* 3. Technical Skills Section */}
                <section id="skills" className="py-28 px-6 max-w-6xl mx-auto backdrop-blur-[2px]">
                    <div className="text-center mb-16">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
                            Arsenal & Expertise
                        </span>
                        <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>
                            Technical Skills.
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {portfolioData.skills.map((skill, index) => {
                            const isSelected = activeSkill === index;
                            return (
                                <motion.div
                                    key={skill.name}
                                    onClick={() => setActiveSkill(index)}
                                    whileHover={{ scale: 1.01 }}
                                    className={`cursor-pointer px-6 py-4 rounded-xl border flex items-center justify-between transition-all ${isSelected
                                            ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/30'
                                            : darkMode
                                                ? 'bg-neutral-900/80 backdrop-blur-sm text-neutral-100 border-neutral-800 hover:border-red-500/50'
                                                : 'bg-white/90 backdrop-blur-sm text-neutral-900 border-neutral-200 hover:border-red-300 shadow-sm'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-red-600'}`} />
                                        <div>
                                            <h3 className="font-black text-sm tracking-wide">{skill.name}</h3>
                                            <p className={`text-[10px] tracking-wider font-semibold uppercase ${isSelected
                                                    ? 'text-red-100'
                                                    : darkMode
                                                        ? 'text-neutral-500'
                                                        : 'text-neutral-400'
                                                }`}>
                                                {skill.category}
                                            </p>
                                        </div>
                                    </div>

                                    <span className={`text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded ${isSelected
                                            ? 'bg-black/20 text-white'
                                            : darkMode
                                                ? 'bg-neutral-800 text-neutral-300'
                                                : 'bg-neutral-100 text-neutral-500'
                                        }`}>
                                        {skill.level}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* 4. Projects Section */}
                <section id="projects" className={`py-24 px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    } backdrop-blur-[2px]`}>
                    <div className="text-center mb-16">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Portfolio</span>
                        <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>Featured Work</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {portfolioData.projects.map((proj) => (
                            <div
                                key={proj.id}
                                className={`p-8 rounded-2xl border transition-all flex flex-col justify-between ${darkMode
                                        ? 'bg-neutral-900/85 backdrop-blur-md border-neutral-800 hover:border-red-500/40 shadow-xl'
                                        : 'bg-white/95 backdrop-blur-md border-neutral-200 shadow-sm hover:shadow-lg'
                                    }`}
                            >
                                <div>
                                    <h3 className={`text-2xl font-black mb-2 uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}>{proj.title}</h3>
                                    <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}>{proj.description}</p>
                                </div>
                                <div>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {proj.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className={`text-xs font-bold px-3 py-1 rounded-md border ${darkMode
                                                        ? 'bg-neutral-800 border-neutral-700 text-neutral-300'
                                                        : 'bg-neutral-100 border-neutral-200 text-neutral-700'
                                                    }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <a
                                        href={proj.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs font-black text-red-600 hover:underline transition-colors uppercase tracking-wider"
                                    >
                                        View Source Code &rarr;
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Contact Section */}
                <section id="contact" className={`py-24 px-6 max-w-xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    }`}>
                    <div className="text-center mb-10">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Get In Touch</span>
                        <h2 className={`text-3xl md:text-4xl font-black uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>Send Message</h2>
                    </div>

                    <form
                        onSubmit={handleFormSubmit}
                        className={`p-8 rounded-2xl border shadow-sm space-y-4 ${darkMode
                                ? 'bg-neutral-900/90 backdrop-blur-md border-neutral-800'
                                : 'bg-white/95 backdrop-blur-md border-neutral-200'
                            }`}
                    >
                        <input
                            type="text"
                            required
                            placeholder="YOUR NAME"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className={`w-full px-4 py-3 border rounded text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 ${darkMode
                                    ? 'bg-black/60 border-neutral-700 text-white placeholder-neutral-500'
                                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                                }`}
                        />
                        <input
                            type="email"
                            required
                            placeholder="YOUR EMAIL"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className={`w-full px-4 py-3 border rounded text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 ${darkMode
                                    ? 'bg-black/60 border-neutral-700 text-white placeholder-neutral-500'
                                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                                }`}
                        />
                        <textarea
                            rows="4"
                            required
                            placeholder="YOUR MESSAGE..."
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className={`w-full px-4 py-3 border rounded text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 resize-none ${darkMode
                                    ? 'bg-black/60 border-neutral-700 text-white placeholder-neutral-500'
                                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
                                }`}
                        />
                        <button
                            type="submit"
                            disabled={status.loading}
                            className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded transition-all shadow-md shadow-red-600/30 cursor-pointer disabled:opacity-50"
                        >
                            {status.loading ? 'Sending...' : 'Transmit Signal'}
                        </button>
                        {status.msg && (
                            <p className="text-center text-xs font-bold text-red-600 mt-2">{status.msg}</p>
                        )}
                    </form>
                </section>

            </div>
        </div>
    );
}
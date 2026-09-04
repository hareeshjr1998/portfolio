
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { portfolioData } from '../data/portfolio.js';
import profilePic from '../assets/hareeshjr.jpeg';

import Background3DStream from '../components/Background3DStream';
import Hero3DCanvas from '../components/Hero3DCanvas';
import AnimatedTerminal from '../components/AnimatedTerminal';
import Navbar from '../components/Navbar';
import MarqueeBanner from '../components/MarqueeBanner';
import heroLogo from '../assets/hero.png';


export default function Home() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });

    const [activeSkill, setActiveSkill] = useState(null);
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState({ loading: false, msg: '' });

    useEffect(() => {
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    }, [darkMode]);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, msg: '' });
        try {
            const response = await fetch('http://localhost:4004/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await response.json();
            if (response.ok) {
                setStatus({ loading: false, msg: 'Message sent successfully!' });
                setForm({ name: '', email: '', subject: '', message: '' });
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
                {/* <section id="skills" className="py-28 px-6 max-w-6xl mx-auto backdrop-blur-[2px]">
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
                </section> */}

                {/* 3. Technical Skills Section */}
                <section id="skills" className="py-28 px-6 max-w-6xl mx-auto backdrop-blur-[2px]">
                    <div className="text-center mb-16">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
                            Arsenal & Expertise
                        </span>
                        <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                            Technical Skills.
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                        {portfolioData.skills.map((skill, index) => {
                            const isSelected = activeSkill === index;

                            return (
                                <motion.div
                                    key={skill.name}
                                    layout
                                    onClick={() => setActiveSkill(isSelected ? null : index)}
                                    whileHover={{ scale: 1.01 }}
                                    transition={{ layout: { duration: 0.25, ease: 'easeInOut' } }}
                                    className={`cursor-pointer px-6 py-4 rounded-xl border transition-all ${isSelected
                                            ? 'bg-neutral-900 text-white border-red-600 shadow-lg shadow-red-600/20'
                                            : darkMode
                                                ? 'bg-neutral-900/80 backdrop-blur-sm text-neutral-100 border-neutral-800 hover:border-red-500/50'
                                                : 'bg-white/90 backdrop-blur-sm text-neutral-900 border-neutral-200 hover:border-red-300 shadow-sm'
                                        }`}
                                >
                                    {/* Top Row: Title + Level Badge */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className={`w-2 h-2 rounded-full transition-colors ${isSelected ? 'bg-red-500 ring-4 ring-red-500/20' : 'bg-red-600'}`} />
                                            <div>
                                                <h3 className="font-black text-sm tracking-wide">{skill.name}</h3>
                                                <p className={`text-[10px] tracking-wider font-semibold uppercase ${isSelected
                                                        ? 'text-red-400'
                                                        : darkMode ? 'text-neutral-500' : 'text-neutral-400'
                                                    }`}>
                                                    {skill.category}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Level Button badge that flips into a close state */}
                                        <div className="flex items-center gap-2">
                                            <span className={`text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded transition-colors ${isSelected
                                                    ? 'bg-red-600 text-white shadow-sm'
                                                    : darkMode
                                                        ? 'bg-neutral-800 text-neutral-300'
                                                        : 'bg-neutral-100 text-neutral-500'
                                                }`}>
                                                {skill.level}
                                            </span>
                                            <span className={`text-xs font-mono transition-transform duration-200 ${isSelected ? 'rotate-180 text-red-500' : 'text-neutral-500'}`}>
                                                ▼
                                            </span>
                                        </div>
                                    </div>

                                    {/* Expandable Drawer: Shows Description & Key Topics */}
                                    {isSelected && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="pt-4 mt-3 border-t border-neutral-800/80 text-left space-y-3"
                                        >
                                            <p className="text-xs text-neutral-300 leading-relaxed font-normal">
                                                {skill.description}
                                            </p>

                                            {skill.highlights && skill.highlights.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 pt-1">
                                                    {skill.highlights.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="text-[10px] font-mono tracking-tight px-2 py-0.5 rounded bg-neutral-800 text-red-300 border border-neutral-700/60"
                                                        >
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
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
                                    <h3 className={`text-2xl font-black mb-3 uppercase tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}>{proj.title}</h3>
                                    <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}>{proj.description}</p>
                                </div>
                                <div className="flex flex-wrap gap-2 pt-2">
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
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Contact Section */}
                <section
                    id="contact"
                    className={`py-24 px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                        } backdrop-blur-[2px]`}
                >
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>
                            Get In Touch
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto rounded-full mb-6" />
                        <p className={`max-w-2xl mx-auto text-sm md:text-base leading-relaxed ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                            }`}>
                            Open to Backend Developer, Node.js Developer, and Software Engineer roles focused on backend development, server deployment, APIs, and scalable cloud infrastructure.
                        </p>
                    </div>

                    {/* Two-Column Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left Column: Let's Connect */}
                        <div className="lg:col-span-5 space-y-6">
                            <div>
                                <h3 className={`text-2xl font-black mb-3 tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-1000'
                                    }`}>
                                    Let&apos;s Connect
                                </h3>
                                <p className={`text-sm leading-relaxed ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}>
                                    Currently looking for Backend Developer, Node.js Developer, or Software Engineer roles.
                                    Experienced in Node.js, Express.js, MongoDB, Redis, RabbitMQ, Nginx, PM2, Linux/Ubuntu, Git, API development, and server deployment.
                                    If you’re a recruiter, developer, or building something interesting — let’s connect!
                                </p>
                            </div>

                            {/* Contact Badges */}
                            <div className="space-y-4 pt-2">
                                {/* Email */}
                                <a
                                    href="mailto:hareeshjrmani@gmail.com"
                                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${darkMode
                                        ? 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
                                        : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
                                        }`}
                                >
                                    <div className="p-3 rounded-lg bg-red-950/40 text-red-500 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            Email
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            hareeshjrmani@gmail.com
                                        </span>
                                    </div>
                                </a>

                                {/* LinkedIn */}
                                <a
                                    href="https://www.linkedin.com/in/hareeshjr98"
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${darkMode
                                        ? 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
                                        : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
                                        }`}
                                >
                                    <div className="p-3 rounded-lg bg-blue-950/40 text-blue-500 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63Z" />
                                        </svg>
                                    </div>
                                    <div className="overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            LinkedIn
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            hareeshjr98
                                        </span>
                                    </div>
                                </a>

                                {/* GitHub */}
                                {/* <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${darkMode
                                        ? 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
                                        : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
                                        }`}
                                > */}
                                {/* <div className="p-3 rounded-lg bg-neutral-800 text-neutral-300 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                                        </svg>
                                    </div>
                                    <div className="overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            GitHub
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            HariN999
                                        </span>
                                    </div>
                                </a> */}
                            </div>
                        </div>



                        {/* Right Column: Send a Message Form */}
                        <div className="lg:col-span-7">
                            <form
                                onSubmit={handleFormSubmit}
                                className={`p-8 rounded-2xl border ${darkMode
                                    ? 'bg-neutral-900/40 border-neutral-800'
                                    : 'bg-white border-neutral-200 shadow-sm'
                                    }`}
                            >
                                <h3 className={`text-2xl font-black mb-6 tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                                    }`}>
                                    Send a Message
                                </h3>

                                <div className="space-y-4">
                                    {/* Name & Email */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                                                Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="Your name"
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                className={`w-full px-4 py-3 rounded-lg text-sm border focus:outline-none transition-all ${darkMode
                                                    ? 'bg-neutral-950/60 border-neutral-800 focus:border-red-600 text-white placeholder-neutral-500'
                                                    : 'bg-neutral-50 border-neutral-200 focus:border-red-600 text-neutral-900 placeholder-neutral-400'
                                                    }`}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                placeholder="your.email@example.com"
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                className={`w-full px-4 py-3 rounded-lg text-sm border focus:outline-none transition-all ${darkMode
                                                    ? 'bg-neutral-950/60 border-neutral-800 focus:border-red-600 text-white placeholder-neutral-500'
                                                    : 'bg-neutral-50 border-neutral-200 focus:border-red-600 text-neutral-900 placeholder-neutral-400'
                                                    }`}
                                            />
                                        </div>
                                    </div>

                                    {/* Subject */}
                                    <div>
                                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="What's this about?"
                                            value={form.subject}
                                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                            className={`w-full px-4 py-3 rounded-lg text-sm border focus:outline-none transition-all ${darkMode
                                                ? 'bg-neutral-950/60 border-neutral-800 focus:border-red-600 text-white placeholder-neutral-500'
                                                : 'bg-neutral-50 border-neutral-200 focus:border-red-600 text-neutral-900 placeholder-neutral-400'
                                                }`}
                                        />
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            rows="5"
                                            required
                                            placeholder="Tell me more about your message..."
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            className={`w-full px-4 py-3 rounded-lg text-sm border focus:outline-none resize-none transition-all ${darkMode
                                                ? 'bg-neutral-950/60 border-neutral-800 focus:border-red-600 text-white placeholder-neutral-500'
                                                : 'bg-neutral-50 border-neutral-200 focus:border-red-600 text-neutral-900 placeholder-neutral-400'
                                                }`}
                                        />
                                    </div>

                                    {/* Send Button */}
                                    <button
                                        type="submit"
                                        disabled={status.loading}
                                        className="w-full flex items-center justify-center gap-2 py-3.5 bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-all shadow-md shadow-red-600/30 cursor-pointer disabled:opacity-50"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="w-4 h-4 -rotate-45 -mt-0.5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2.5}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                            />
                                        </svg>
                                        {status.loading ? 'Sending...' : 'Send Message'}
                                    </button>

                                    {status.msg && (
                                        <p className="text-center text-xs font-bold text-red-600 pt-1 tracking-wide">
                                            {status.msg}
                                        </p>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );

}

// export default function Home() {
//     const [darkMode, setDarkMode] = useState(() => {
//         return localStorage.getItem('theme') === 'dark';
//     });

//     const [activeSkill, setActiveSkill] = useState(null);
//     const [form, setForm] = useState({ name: '', email: '', message: '' });
//     const [status, setStatus] = useState({ loading: false, msg: '' });

//     useEffect(() => {
//         localStorage.setItem('theme', darkMode ? 'dark' : 'light');
//     }, [darkMode]);

//     const handleFormSubmit = async (e) => {
//         e.preventDefault();
//         setStatus({ loading: true, msg: '' });
//         try {
//             const response = await fetch('http://localhost:4004/api/contact', {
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
//         <div className={`relative min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-[#f8f6f2] text-neutral-900'
//             } overflow-x-hidden selection:bg-red-600 selection:text-white`}>

//             {/* 3D Dynamic Background Stream */}
//             <Background3DStream darkMode={darkMode} />

//             {/* Main Content Layer */}
//             <div className="relative z-10">
//                 <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

//                 {/* 1. Hero Section (ONLY place for 3D Reactor + Terminal) */}
//                 <section id="hero" className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex items-center">
//                     <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-center">

//                         {/* Left Column: Title, Subtitle, CTA */}
//                         <div className="lg:col-span-7 space-y-6">
//                             <p className="text-xs font-black tracking-widest text-red-600 uppercase">
//                                 {portfolioData.profile.tagline}
//                             </p>

//                             <h1 className={`text-6xl md:text-8xl font-black tracking-tight leading-none uppercase hero-title-shadow ${darkMode ? 'text-white' : 'text-neutral-950'
//                                 }`}>
//                                 {portfolioData.profile.name}
//                             </h1>

//                             <p className={`text-base max-w-lg leading-relaxed pt-2 ${darkMode ? 'text-neutral-300' : 'text-neutral-600'
//                                 }`}>
//                                 {portfolioData.profile.bioParagraph1}
//                             </p>

//                             <div className="flex flex-wrap gap-4 pt-4">
//                                 <a
//                                     href="#projects"
//                                     className="px-8 py-3.5 bg-red-600 text-white font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all hover:-translate-y-0.5"
//                                 >
//                                     Explore Projects
//                                 </a>
//                                 <a
//                                     href={portfolioData.profile.resumeLink}
//                                     download
//                                     className={`px-8 py-3.5 font-bold text-xs tracking-wider uppercase rounded transition-all hover:-translate-y-0.5 ${darkMode
//                                         ? 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700'
//                                         : 'bg-neutral-900 text-white hover:bg-black'
//                                         }`}
//                                 >
//                                     Download Resume
//                                 </a>
//                             </div>
//                         </div>

//                         {/* Right Column: Exactly ONE 3D Reactor + ONE Terminal */}
//                         <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
//                             <Hero3DCanvas darkMode={darkMode} />
//                             <AnimatedTerminal darkMode={darkMode} />
//                         </div>

//                     </div>
//                 </section>

//                 {/* Marquee Banner */}
//                 <MarqueeBanner items={portfolioData.ticker} />

//                 {/* 2. About Section (Profile Photo Only) */}
//                 <section id="about" className={`py-28 px-6 max-w-7xl mx-auto border-b ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
//                     } backdrop-blur-[2px]`}>
//                     <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

//                         <div className="lg:col-span-7 space-y-6">
//                             <div className="flex items-center gap-3">
//                                 <span className="h-[2px] w-6 bg-red-600" />
//                                 <span className="text-xs font-black tracking-widest text-red-600 uppercase">
//                                     {portfolioData.profile.aboutSubheading}
//                                 </span>
//                             </div>

//                             <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
//                                 }`}>
//                                 {portfolioData.profile.name}
//                             </h2>

//                             <p className={`leading-relaxed text-base ${darkMode ? 'text-neutral-300' : 'text-neutral-700'
//                                 }`}>
//                                 {portfolioData.profile.bioParagraph1}
//                             </p>

//                             <p className={`leading-relaxed text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
//                                 }`}>
//                                 {portfolioData.profile.bioParagraph2}
//                             </p>
//                         </div>

//                         <div className="lg:col-span-5 flex justify-center">
//                             <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-red-500 p-2 flex items-center justify-center">
//                                 <div className={`w-full h-full rounded-full overflow-hidden border ${darkMode ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white'
//                                     }`}>
//                                     <img
//                                         src={profilePic}
//                                         alt={portfolioData.profile.name}
//                                         className="w-full h-full object-cover object-center"
//                                     />
//                                 </div>
//                             </div>
//                         </div>

//                     </div>
//                 </section>

//                 {/* 3. Technical Skills Section */}
//                 <section id="skills" className="py-28 px-6 max-w-6xl mx-auto backdrop-blur-[2px]">
//                     <div className="text-center mb-16">
//                         <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
//                             Arsenal & Expertise
//                         </span>
//                         <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
//                             }`}>
//                             Technical Skills.
//                         </h2>
//                         <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         {portfolioData.skills.map((skill, index) => {
//                             const isSelected = activeSkill === index;
//                             return (
//                                 <motion.div
//                                     key={skill.name}
//                                     onClick={() => setActiveSkill(index)}
//                                     whileHover={{ scale: 1.01 }}
//                                     className={`cursor-pointer px-6 py-4 rounded-xl border flex items-center justify-between transition-all ${isSelected
//                                         ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/30'
//                                         : darkMode
//                                             ? 'bg-neutral-900/80 backdrop-blur-sm text-neutral-100 border-neutral-800 hover:border-red-500/50'
//                                             : 'bg-white/90 backdrop-blur-sm text-neutral-900 border-neutral-200 hover:border-red-300 shadow-sm'
//                                         }`}
//                                 >
//                                     <div className="flex items-center gap-3">
//                                         <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-red-600'}`} />
//                                         <div>
//                                             <h3 className="font-black text-sm tracking-wide">{skill.name}</h3>
//                                             <p className={`text-[10px] tracking-wider font-semibold uppercase ${isSelected
//                                                 ? 'text-red-100'
//                                                 : darkMode
//                                                     ? 'text-neutral-500'
//                                                     : 'text-neutral-400'
//                                                 }`}>
//                                                 {skill.category}
//                                             </p>
//                                         </div>
//                                     </div>

//                                     <span className={`text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded ${isSelected
//                                         ? 'bg-black/20 text-white'
//                                         : darkMode
//                                             ? 'bg-neutral-800 text-neutral-300'
//                                             : 'bg-neutral-100 text-neutral-500'
//                                         }`}>
//                                         {skill.level}
//                                     </span>
//                                 </motion.div>
//                             );
//                         })}
//                     </div>
//                 </section>

//                 {/* 4. Projects Section */}
//                 <section id="projects" className={`py-24 px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
//                     } backdrop-blur-[2px]`}>
//                     <div className="text-center mb-16">
//                         <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Portfolio</span>
//                         <h2 className={`text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
//                             }`}>Featured Work</h2>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                         {portfolioData.projects.map((proj) => (
//                             <div
//                                 key={proj.id}
//                                 className={`p-8 rounded-2xl border transition-all flex flex-col justify-between ${darkMode
//                                     ? 'bg-neutral-900/85 backdrop-blur-md border-neutral-800 hover:border-red-500/40 shadow-xl'
//                                     : 'bg-white/95 backdrop-blur-md border-neutral-200 shadow-sm hover:shadow-lg'
//                                     }`}
//                             >
//                                 <div>
//                                     <h3 className={`text-2xl font-black mb-2 uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
//                                         }`}>{proj.title}</h3>
//                                     <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
//                                         }`}>{proj.description}</p>
//                                 </div>
//                                 <div>
//                                     <div className="flex flex-wrap gap-2 mb-6">
//                                         {proj.tags.map((tag) => (
//                                             <span
//                                                 key={tag}
//                                                 className={`text-xs font-bold px-3 py-1 rounded-md border ${darkMode
//                                                     ? 'bg-neutral-800 border-neutral-700 text-neutral-300'
//                                                     : 'bg-neutral-100 border-neutral-200 text-neutral-700'
//                                                     }`}
//                                             >
//                                                 {tag}
//                                             </span>
//                                         ))}
//                                     </div>
//                                     <a
//                                         href={proj.github}
//                                         target="_blank"
//                                         rel="noreferrer"
//                                         className="text-xs font-black text-red-600 hover:underline transition-colors uppercase tracking-wider"
//                                     >
//                                         View Source Code &rarr;
//                                     </a>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 {/* 5. Contact Section */}
//                 <section id="contact" className={`py-24 px-6 max-w-xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
//                     }`}>
//                     <div className="text-center mb-10">
//                         <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Get In Touch</span>
//                         <h2 className={`text-3xl md:text-4xl font-black uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
//                             }`}>Send Message</h2>
//                     </div>

//                     <form
//                         onSubmit={handleFormSubmit}
//                         className={`p-8 rounded-2xl border shadow-sm space-y-4 ${darkMode
//                             ? 'bg-neutral-900/90 backdrop-blur-md border-neutral-800'
//                             : 'bg-white/95 backdrop-blur-md border-neutral-200'
//                             }`}
//                     >
//                         <input
//                             type="text"
//                             required
//                             placeholder="YOUR NAME"
//                             value={form.name}
//                             onChange={(e) => setForm({ ...form, name: e.target.value })}
//                             className={`w-full px-4 py-3 border rounded text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 ${darkMode
//                                 ? 'bg-black/60 border-neutral-700 text-white placeholder-neutral-500'
//                                 : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
//                                 }`}
//                         />
//                         <input
//                             type="email"
//                             required
//                             placeholder="YOUR EMAIL"
//                             value={form.email}
//                             onChange={(e) => setForm({ ...form, email: e.target.value })}
//                             className={`w-full px-4 py-3 border rounded text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 ${darkMode
//                                 ? 'bg-black/60 border-neutral-700 text-white placeholder-neutral-500'
//                                 : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
//                                 }`}
//                         />
//                         <textarea
//                             rows="4"
//                             required
//                             placeholder="YOUR MESSAGE..."
//                             value={form.message}
//                             onChange={(e) => setForm({ ...form, message: e.target.value })}
//                             className={`w-full px-4 py-3 border rounded text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-red-600 resize-none ${darkMode
//                                 ? 'bg-black/60 border-neutral-700 text-white placeholder-neutral-500'
//                                 : 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-400'
//                                 }`}
//                         />
//                         <button
//                             type="submit"
//                             disabled={status.loading}
//                             className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded transition-all shadow-md shadow-red-600/30 cursor-pointer disabled:opacity-50"
//                         >
//                             {status.loading ? 'Sending...' : 'Transmit Signal'}
//                         </button>
//                         {status.msg && (
//                             <p className="text-center text-xs font-bold text-red-600 mt-2">{status.msg}</p>
//                         )}
//                     </form>
//                 </section>

//             </div>
//         </div>
//     );
// }
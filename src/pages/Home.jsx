import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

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

    const [activeCategory, setActiveCategory] = useState('ALL');
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState({ loading: false, type: '', msg: '' });

    useEffect(() => {
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    }, [darkMode]);

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        const serviceId = 'service_94lts7c';
        const templateId = 'template_ez8a9w8';
        const publicKey = 'GxV7X1DyL8v7kzJDy';

        setStatus({ loading: true, type: '', msg: '' });
        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    name: form.name,
                    email: form.email,
                    from_name: form.name,
                    from_email: form.email,
                    subject: form.subject,
                    message: form.message,
                    to_name: portfolioData.profile.name,
                    reply_to: form.email,
                },
                { publicKey }
            );
            setStatus({ loading: false, type: 'success', msg: 'Message sent successfully!' });
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus({
                loading: false,
                type: 'error',
                msg: `Failed to send via EmailJS. You can reach me directly at ${portfolioData.contact.email}.`,
            });
        }
    };

    const cardSurface = darkMode
        ? 'bg-neutral-900/80 border-neutral-800'
        : 'bg-white/90 border-neutral-200 shadow-sm';

    const contactBadgeClass = `flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl border transition-all ${darkMode
        ? 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
        : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
        }`;

    return (
        <div className={`relative min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-[#f8f6f2] text-neutral-900'
            } overflow-x-hidden selection:bg-red-600 selection:text-white`}>

            {/* 3D Dynamic Background Stream */}
            <Background3DStream darkMode={darkMode} />

            {/* Main Content Layer */}
            <div className="relative z-10">
                <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

                {/* 1. Hero Section (ONLY place for 3D Reactor + Terminal) */}
                <section id="hero" className="scroll-mt-20 min-h-[calc(100vh-4rem)] pt-24 pb-12 lg:pt-24 lg:pb-12 px-4 sm:px-6 max-w-7xl mx-auto flex items-center">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 w-full items-center">

                        {/* Left Column: Title, Subtitle, CTA */}
                        <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
                            <p className="text-[11px] sm:text-xs font-black tracking-widest text-red-600 uppercase">
                                {portfolioData.profile.tagline}
                            </p>

                            <h1 className={`text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight leading-none uppercase hero-title-shadow ${darkMode ? 'text-white' : 'text-neutral-950'
                                }`}>
                                {portfolioData.profile.name}
                            </h1>

                            <p className={`text-sm sm:text-base max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1 ${darkMode ? 'text-neutral-300' : 'text-neutral-600'
                                }`}>
                                {portfolioData.profile.bioParagraph1}
                            </p>

                            <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-3">
                                <a
                                    href="#projects"
                                    className="w-full sm:w-auto text-center px-6 sm:px-7 py-3.5 bg-red-600 text-white font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all hover:-translate-y-0.5"
                                >
                                    Explore Projects
                                </a>
                                <a
                                    href={portfolioData.profile.resumeLink}
                                    download
                                    className={`w-full sm:w-auto text-center px-6 sm:px-7 py-3.5 font-bold text-xs tracking-wider uppercase rounded transition-all hover:-translate-y-0.5 ${darkMode
                                        ? 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700'
                                        : 'bg-neutral-900 text-white hover:bg-black'
                                        }`}
                                >
                                    Download Resume
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Exactly ONE 3D Reactor + ONE Terminal */}
                        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-3 w-full">
                            <Hero3DCanvas darkMode={darkMode} />
                            <AnimatedTerminal darkMode={darkMode} />
                        </div>

                    </div>
                </section>

                {/* Marquee Banner */}
                <MarqueeBanner items={portfolioData.ticker} />

                {/* 2. About Section (Technical Profile & Photo) */}
                <section id="about" className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-b ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    } backdrop-blur-[2px]`}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <span className="h-[2px] w-6 bg-red-600" />
                                    <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                        {portfolioData.profile.aboutSubheading}
                                    </span>
                                </div>
                                <span className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${darkMode
                                    ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                                    : 'bg-white border-neutral-200 text-neutral-700'
                                    }`}>
                                    {portfolioData.profile.location}
                                </span>
                            </div>

                            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                                }`}>
                                {portfolioData.profile.name}
                            </h2>

                            <div className="space-y-3">
                                <p className={`leading-relaxed text-sm sm:text-base ${darkMode ? 'text-neutral-300' : 'text-neutral-700'
                                    }`}>
                                    {portfolioData.profile.bioParagraph1}
                                </p>
                                <p className={`leading-relaxed text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}>
                                    {portfolioData.profile.bioParagraph2}
                                </p>
                                <p className={`leading-relaxed text-sm ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}>
                                    {portfolioData.profile.bioParagraph3}
                                </p>
                            </div>

                            {/* Technical Telemetry Metrics */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                                {portfolioData.profile.stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className={`p-3.5 rounded-xl border ${cardSurface}`}
                                    >
                                        <span className="text-lg sm:text-xl font-black font-mono text-red-600 block">
                                            {stat.value}
                                        </span>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                            }`}>
                                            {stat.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Core Engineering Architecture Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                {portfolioData.profile.architectureFocus.map((item) => (
                                    <div
                                        key={item.title}
                                        className={`p-4 rounded-xl border transition-colors ${darkMode
                                            ? 'bg-neutral-900/60 border-neutral-800 hover:border-red-600/40'
                                            : 'bg-white/80 border-neutral-200 hover:border-red-300 shadow-sm'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                            <h3 className={`text-xs font-black uppercase tracking-wider ${darkMode ? 'text-white' : 'text-neutral-900'
                                                }`}>
                                                {item.title}
                                            </h3>
                                        </div>
                                        <p className={`text-xs leading-relaxed ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                            }`}>
                                            {item.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-5 flex justify-center">
                            <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full border-2 border-red-500 p-2 flex items-center justify-center">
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
                <section id="skills" className="scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto backdrop-blur-[2px]">
                    <div className="text-center mb-8 sm:mb-12">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
                            Arsenal &amp; Telemetry
                        </span>
                        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                            Technical Skills.
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
                    </div>

                    {/* Category Filter Bar */}
                    <div className="flex flex-wrap justify-center gap-2 mb-10">
                        {['ALL', ...portfolioData.skills.map((s) => s.category)].map((category) => {
                            const isActive = activeCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer ${isActive
                                        ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/30'
                                        : darkMode
                                            ? 'bg-neutral-900/70 text-neutral-400 border-neutral-800 hover:border-red-500/50 hover:text-white'
                                            : 'bg-white/80 text-neutral-600 border-neutral-200 hover:border-red-400 hover:text-neutral-900'
                                        }`}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>

                    {/* Telemetry Bento Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {portfolioData.skills
                            .filter((skill) => activeCategory === 'ALL' || skill.category === activeCategory)
                            .map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    layout
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className={`group relative p-4 sm:p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${darkMode
                                        ? 'bg-neutral-900/80 border-neutral-800 hover:border-red-600/60 hover:shadow-xl hover:shadow-red-950/25'
                                        : 'bg-white/95 border-neutral-200 hover:border-red-400 shadow-sm hover:shadow-lg'
                                        }`}
                                >
                                    <div>
                                        {/* Top Telemetry Row */}
                                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-red-600/15">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-red-600 group-hover:animate-ping" />
                                                <span className="text-[10px] font-mono font-bold tracking-widest text-red-600 uppercase">
                                                    {String(index + 1).padStart(2, '0')} // {skill.category}
                                                </span>
                                            </div>
                                            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${darkMode
                                                ? 'bg-neutral-800/90 border-neutral-700 text-neutral-300'
                                                : 'bg-neutral-100 border-neutral-200 text-neutral-600'
                                                }`}>
                                                {skill.level}
                                            </span>
                                        </div>

                                        {/* Skill Group Title & Description */}
                                        <h3 className={`font-black text-base tracking-tight uppercase mb-2 ${darkMode ? 'text-white' : 'text-neutral-900'
                                            }`}>
                                            {skill.name}
                                        </h3>
                                        <p className={`text-xs leading-relaxed mb-5 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                            }`}>
                                            {skill.description}
                                        </p>
                                    </div>

                                    {/* Always-Visible Tech Chips */}
                                    {skill.highlights && skill.highlights.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-2">
                                            {skill.highlights.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border transition-colors ${darkMode
                                                        ? 'bg-neutral-950/80 border-neutral-800 text-red-300 group-hover:border-red-600/40'
                                                        : 'bg-red-50/70 border-red-200/80 text-red-700 group-hover:border-red-300'
                                                        }`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                    </div>
                </section>

                {/* 4. Experience Section */}
                <section id="experience" className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    } backdrop-blur-[2px]`}>
                    <div className="text-center mb-10 sm:mb-16">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
                            Mission Log
                        </span>
                        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>
                            Experience.
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
                    </div>

                    <div className="space-y-6 sm:space-y-8">
                        {portfolioData.experience.map((exp) => (
                            <div
                                key={`${exp.company}-${exp.period}`}
                                className={`p-5 sm:p-6 md:p-8 rounded-2xl border backdrop-blur-md ${cardSurface}`}
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-5 sm:pb-6 mb-5 sm:mb-6 border-b border-red-600/20">
                                    <div>
                                        <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                            {exp.company} • {exp.location}
                                        </span>
                                        <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-tight mt-1 ${darkMode ? 'text-white' : 'text-neutral-900'
                                            }`}>
                                            {exp.role}
                                        </h3>
                                    </div>
                                    <span className={`self-start md:self-center text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${darkMode
                                        ? 'bg-neutral-800 border-neutral-700 text-red-400'
                                        : 'bg-red-50 border-red-200 text-red-600'
                                        }`}>
                                        {exp.period}
                                    </span>
                                </div>

                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {exp.highlights.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-neutral-700'
                                                }`}
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Projects Section */}
                <section id="projects" className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    } backdrop-blur-[2px]`}>
                    <div className="text-center mb-10 sm:mb-16">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">Portfolio</span>
                        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>Featured Work</h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
                        {portfolioData.projects.map((proj) => (
                            <div
                                key={proj.id}
                                className={`p-5 sm:p-6 md:p-8 rounded-2xl border transition-all flex flex-col justify-between ${darkMode
                                    ? 'bg-neutral-900/85 backdrop-blur-md border-neutral-800 hover:border-red-500/40 shadow-xl'
                                    : 'bg-white/95 backdrop-blur-md border-neutral-200 shadow-sm hover:shadow-lg'
                                    }`}
                            >
                                <div>
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-3">
                                        <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'
                                            }`}>{proj.title}</h3>
                                        {proj.period && (
                                            <span className={`self-start sm:self-auto text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border shrink-0 ${darkMode
                                                ? 'bg-neutral-800 border-neutral-700 text-red-400'
                                                : 'bg-red-50 border-red-200 text-red-600'
                                                }`}>
                                                {proj.period}
                                            </span>
                                        )}
                                    </div>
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

                {/* 6. Education Section */}
                <section id="education" className={`scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                    } backdrop-blur-[2px]`}>
                    <div className="text-center mb-8 sm:mb-12">
                        <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
                            Academic Foundation
                        </span>
                        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>
                            Education.
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto mt-4" />
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {portfolioData.education.map((edu) => (
                            <div
                                key={edu.degree}
                                className={`p-5 sm:p-6 md:p-8 rounded-2xl border backdrop-blur-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${cardSurface}`}
                            >
                                <div>
                                    <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                        {edu.institution}
                                    </span>
                                    <h3 className={`text-lg sm:text-xl font-black uppercase tracking-tight mt-1 ${darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}>
                                        {edu.degree}
                                    </h3>
                                    {edu.location && (
                                        <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                                            {edu.location}
                                        </p>
                                    )}
                                </div>
                                <span className={`self-start sm:self-center text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${darkMode
                                    ? 'bg-neutral-800 border-neutral-700 text-red-400'
                                    : 'bg-red-50 border-red-200 text-red-600'
                                    }`}>
                                    {edu.period}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 7. Contact Section */}
                <section
                    id="contact"
                    className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t ${darkMode ? 'border-neutral-800' : 'border-neutral-200'
                        } backdrop-blur-[2px]`}
                >
                    <div className="text-center mb-10 sm:mb-16">
                        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>
                            Get In Touch
                        </h2>
                        <div className="w-12 h-1 bg-red-600 mx-auto rounded-full mb-5 sm:mb-6" />
                        <p className={`max-w-2xl mx-auto text-sm md:text-base leading-relaxed ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                            }`}>
                            {portfolioData.contact.headline}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        {/* Left Column: Let's Connect */}
                        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
                            <div>
                                <h3 className={`text-xl sm:text-2xl font-black mb-3 tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                                    }`}>
                                    Let&apos;s Connect
                                </h3>
                                <p className={`text-sm leading-relaxed ${darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}>
                                    {portfolioData.contact.description}
                                </p>
                            </div>

                            {/* Contact Badges */}
                            <div className="space-y-3 sm:space-y-4 pt-2">
                                <a href={`mailto:${portfolioData.contact.email}`} className={contactBadgeClass}>
                                    <div className="p-3 rounded-lg bg-red-950/40 text-red-500 flex items-center justify-center shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1 overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            Email
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            {portfolioData.contact.email}
                                        </span>
                                    </div>
                                </a>

                                <a href={`tel:${portfolioData.contact.phone}`} className={contactBadgeClass}>
                                    <div className="p-3 rounded-lg bg-emerald-950/40 text-emerald-500 flex items-center justify-center shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1 overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            Phone
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            {portfolioData.contact.phoneDisplay}
                                        </span>
                                    </div>
                                </a>

                                <a
                                    href={portfolioData.contact.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={contactBadgeClass}
                                >
                                    <div className="p-3 rounded-lg bg-blue-950/40 text-blue-500 flex items-center justify-center shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63Z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1 overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            LinkedIn
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            {portfolioData.contact.linkedinHandle}
                                        </span>
                                    </div>
                                </a>

                                <div className={contactBadgeClass}>
                                    <div className="p-3 rounded-lg bg-red-950/40 text-red-500 flex items-center justify-center shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1 overflow-hidden">
                                        <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                            Location
                                        </span>
                                        <span className={`text-xs sm:text-sm font-medium truncate block ${darkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>
                                            {portfolioData.contact.location}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Send a Message Form */}
                        <div className="lg:col-span-7">
                            <form
                                onSubmit={handleFormSubmit}
                                className={`p-5 sm:p-6 md:p-8 rounded-2xl border ${darkMode
                                    ? 'bg-neutral-900/40 border-neutral-800'
                                    : 'bg-white border-neutral-200 shadow-sm'
                                    }`}
                            >
                                <h3 className={`text-xl sm:text-2xl font-black mb-5 sm:mb-6 tracking-tight uppercase ${darkMode ? 'text-white' : 'text-neutral-900'
                                    }`}>
                                    Send a Message
                                </h3>

                                <div className="space-y-4">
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
                                        <p className={`text-center text-xs font-bold pt-1 tracking-wide ${status.type === 'success' ? 'text-emerald-500' : 'text-red-600'
                                            }`}>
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

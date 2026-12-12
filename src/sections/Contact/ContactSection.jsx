import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../../components/common/SectionHeading';
import ScrollReveal from '../../components/animations/ScrollReveal';
import { SPRING_SNAPPY, VIEWPORT_LIST } from '../../animations/animationConfig';
import { staggerContainer, staggerItem } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { sendContactEmail } from '../../services/emailService';

export default function ContactSection({ contact, profileName, darkMode }) {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState({ loading: false, type: '', msg: '' });
    const reducedMotion = useReducedMotion();

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, type: '', msg: '' });

        try {
            await sendContactEmail({ form, recipientName: profileName });
            setStatus({ loading: false, type: 'success', msg: 'Message sent successfully!' });
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus({
                loading: false,
                type: 'error',
                msg: `Failed to send via EmailJS. You can reach me directly at ${contact.email}.`,
            });
        }
    };

    const contactBadgeClass = `group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl border transition-all duration-300 ${
        darkMode
            ? 'bg-neutral-900/60 border-neutral-800 hover:border-red-600/40'
            : 'bg-neutral-50 border-neutral-200 hover:border-red-300'
    }`;

    const inputClass = `w-full px-4 py-3 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all duration-200 ${
        darkMode
            ? 'bg-neutral-950/60 border-neutral-800 focus:border-red-600 text-white placeholder-neutral-500'
            : 'bg-neutral-50 border-neutral-200 focus:border-red-600 text-neutral-900 placeholder-neutral-400'
    }`;

    return (
        <section
            id="contact"
            className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t ${
                darkMode ? 'border-neutral-800' : 'border-neutral-200'
            } backdrop-blur-[2px]`}
        >
            <SectionHeading
                title="Get In Touch"
                subtitle={contact.headline}
                darkMode={darkMode}
                className="text-center mb-10 sm:mb-16"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: Let's Connect */}
                <ScrollReveal variant="fadeRight" className="lg:col-span-5 space-y-5 sm:space-y-6">
                    <div>
                        <h3
                            className={`text-xl sm:text-2xl font-black mb-3 tracking-tight uppercase ${
                                darkMode ? 'text-white' : 'text-neutral-900'
                            }`}
                        >
                            Let&apos;s Connect
                        </h3>
                        <p
                            className={`text-sm leading-relaxed ${
                                darkMode ? 'text-neutral-400' : 'text-neutral-600'
                            }`}
                        >
                            {contact.description}
                        </p>
                    </div>

                    {/* Contact Badges */}
                    <motion.div
                        variants={reducedMotion ? undefined : staggerContainer}
                        initial={reducedMotion ? false : 'hidden'}
                        whileInView={reducedMotion ? undefined : 'visible'}
                        viewport={VIEWPORT_LIST}
                        className="space-y-3 sm:space-y-4 pt-2"
                    >
                        <motion.a
                            variants={reducedMotion ? undefined : staggerItem}
                            whileHover={reducedMotion ? undefined : { x: 4 }}
                            href={`mailto:${contact.email}`}
                            className={contactBadgeClass}
                        >
                            <div className="p-3 rounded-lg bg-red-950/40 text-red-500 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <div className="min-w-0 flex-1 overflow-hidden">
                                <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                    Email
                                </span>
                                <span
                                    className={`text-xs sm:text-sm font-medium truncate block ${
                                        darkMode ? 'text-neutral-200' : 'text-neutral-900'
                                    }`}
                                >
                                    {contact.email}
                                </span>
                            </div>
                        </motion.a>

                        <motion.a
                            variants={reducedMotion ? undefined : staggerItem}
                            whileHover={reducedMotion ? undefined : { x: 4 }}
                            href={`tel:${contact.phone}`}
                            className={contactBadgeClass}
                        >
                            <div className="p-3 rounded-lg bg-emerald-950/40 text-emerald-500 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                    />
                                </svg>
                            </div>
                            <div className="min-w-0 flex-1 overflow-hidden">
                                <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                    Phone
                                </span>
                                <span
                                    className={`text-xs sm:text-sm font-medium truncate block ${
                                        darkMode ? 'text-neutral-200' : 'text-neutral-900'
                                    }`}
                                >
                                    {contact.phoneDisplay}
                                </span>
                            </div>
                        </motion.a>

                        <motion.a
                            variants={reducedMotion ? undefined : staggerItem}
                            whileHover={reducedMotion ? undefined : { x: 4 }}
                            href={contact.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className={contactBadgeClass}
                        >
                            <div className="p-3 rounded-lg bg-blue-950/40 text-blue-500 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5 fill-current"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63Z" />
                                </svg>
                            </div>
                            <div className="min-w-0 flex-1 overflow-hidden">
                                <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                    LinkedIn
                                </span>
                                <span
                                    className={`text-xs sm:text-sm font-medium truncate block ${
                                        darkMode ? 'text-neutral-200' : 'text-neutral-900'
                                    }`}
                                >
                                    {contact.linkedinHandle}
                                </span>
                            </div>
                        </motion.a>

                        <motion.div
                            variants={reducedMotion ? undefined : staggerItem}
                            className={contactBadgeClass}
                        >
                            <div className="p-3 rounded-lg bg-red-950/40 text-red-500 flex items-center justify-center shrink-0">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                            </div>
                            <div className="min-w-0 flex-1 overflow-hidden">
                                <span className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase block">
                                    Location
                                </span>
                                <span
                                    className={`text-xs sm:text-sm font-medium truncate block ${
                                        darkMode ? 'text-neutral-200' : 'text-neutral-900'
                                    }`}
                                >
                                    {contact.location}
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                </ScrollReveal>

                {/* Right Column: Send a Message Form */}
                <ScrollReveal variant="fadeLeft" delay={0.08} className="lg:col-span-7">
                    <form
                        onSubmit={handleFormSubmit}
                        className={`p-5 sm:p-6 md:p-8 rounded-2xl border ${
                            darkMode
                                ? 'bg-neutral-900/40 border-neutral-800'
                                : 'bg-white border-neutral-200 shadow-sm'
                        }`}
                    >
                        <h3
                            className={`text-xl sm:text-2xl font-black mb-5 sm:mb-6 tracking-tight uppercase ${
                                darkMode ? 'text-white' : 'text-neutral-900'
                            }`}
                        >
                            Send a Message
                        </h3>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2"
                                    >
                                        Name *
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        required
                                        placeholder="Your name"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2"
                                    >
                                        Email *
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        required
                                        placeholder="your.email@example.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className={inputClass}
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2"
                                >
                                    Subject *
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    required
                                    placeholder="What's this about?"
                                    value={form.subject}
                                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2"
                                >
                                    Message *
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows="5"
                                    required
                                    placeholder="Tell me more about your message..."
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    className={`${inputClass} resize-none`}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status.loading}
                                whileHover={reducedMotion || status.loading ? undefined : { y: -2, scale: 1.01 }}
                                whileTap={reducedMotion || status.loading ? undefined : { scale: 0.98 }}
                                transition={SPRING_SNAPPY}
                                className="w-full flex items-center justify-center gap-2 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-colors shadow-md shadow-red-600/30 cursor-pointer disabled:opacity-50"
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
                            </motion.button>

                            <AnimatePresence>
                                {status.msg && (
                                    <motion.p
                                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={reducedMotion ? undefined : { opacity: 0 }}
                                        role="status"
                                        aria-live="polite"
                                        className={`text-center text-xs font-bold pt-1 tracking-wide ${
                                            status.type === 'success' ? 'text-emerald-500' : 'text-red-600'
                                        }`}
                                    >
                                        {status.msg}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    </form>
                </ScrollReveal>
            </div>
        </section>
    );
}

export default function RoadmapIcon({ name, className = 'w-5 h-5' }) {
    switch (name) {
        case 'nodejs':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l8.5 4.9v10.2L12 22l-8.5-4.9V6.9L12 2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 15V9l5 6V9" />
                </svg>
            );
        case 'express':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path strokeLinecap="round" d="M7 10h4M7 14h10M14 10h3" />
                </svg>
            );
        case 'mongodb':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c4.5 4.2 5.5 9.2 3.2 13.4-1 1.8-2.2 2.9-3.2 3.6-1-.7-2.2-1.8-3.2-3.6C6.5 12.2 7.5 7.2 12 3z" />
                    <path strokeLinecap="round" d="M12 10v11" />
                </svg>
            );
        case 'engineering':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="12" cy="12" r="3" />
                    <path strokeLinecap="round" d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
                </svg>
            );
        case 'security':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5.5c0 4.6-3 8.5-7 9.5-4-1-7-4.9-7-9.5V6l7-3z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.5l1.8 1.8 3.5-3.8" />
                </svg>
            );
        case 'linux':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 9.5l3 2.5-3 2.5M12.5 14.5h4" />
                </svg>
            );
        case 'cloud':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 18h10a4 4 0 00.8-7.9A5.5 5.5 0 007.2 8.7 4 4 0 007 18z" />
                </svg>
            );
        case 'pm2':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 15a8 8 0 1116 0" />
                    <path strokeLinecap="round" d="M12 15l4-4M12 15a1 1 0 100 2 1 1 0 000-2z" />
                </svg>
            );
        case 'nginx':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path strokeLinecap="round" d="M8 10V7a4 4 0 018 0v3M12 14v2" />
                </svg>
            );
        case 'deploy':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 010 18M12 3a13 13 0 000 18" />
                </svg>
            );
        case 'devops':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h11l-2.5-2.5M20 16H9l2.5 2.5" />
                    <rect x="3" y="12" width="4" height="4" rx="1" />
                    <rect x="17" y="8" width="4" height="4" rx="1" />
                </svg>
            );
        case 'ai':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.9L12 3z" />
                    <path strokeLinecap="round" d="M18.5 16.5l.8 2 .8-2 2-.8-2-.8-.8-2-.8 2-2 .8 2 .8z" />
                </svg>
            );
        case 'agentic':
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <circle cx="12" cy="12" r="2.8" />
                    <circle cx="5" cy="6" r="2" />
                    <circle cx="19" cy="6" r="2" />
                    <circle cx="5" cy="18" r="2" />
                    <circle cx="19" cy="18" r="2" />
                    <path strokeLinecap="round" d="M6.8 7.4l3.2 2.8M17.2 7.4L14 10.2M6.8 16.6l3.2-2.8M17.2 16.6L14 13.8" />
                </svg>
            );
        case 'infinity':
        default:
            return (
                <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M18.18 8c2.1 0 3.82 1.79 3.82 4s-1.72 4-3.82 4c-2.55 0-4.38-2.3-6.18-4s-3.63-4-6.18-4C3.72 8 2 9.79 2 12s1.72 4 3.82 4c2.55 0 4.38-2.3 6.18-4s3.63-4 6.18-4z"
                    />
                </svg>
            );
    }
}

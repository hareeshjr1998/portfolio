import link from '../assets/hareesh.pdf';

export const portfolioData = {
    profile: {
        tagline: " BACKEND ENGINEER & SERVER ADMINSTRATOR AND DEPLOY",
        name: "HAREESH JR.",
        aboutSubheading: "ENGINEERING PHILOSOPHY",
        bioParagraph1:
            "I'm a Backend Engineer & Server Adminstrator And Deployer specializing in scalable web architectures, high-performance REST APIs, and modern responsive user interfaces.",
        bioParagraph2:
            "From crafting intuitive client interfaces to designing resilient database models and backend services, I transform complex technical challenges into seamless digital products.",
        resumeLink: link,
    },
    ticker: [
        "NODE.JS & EXPRESS",
        "MONGODB & MONGOOSE",
        "REST APIS",
        "HOSTINGER & DIGITALOCEAN",
        "SERVER ADMINSTRATION & DEPLOYMENT",
        "DATABASE ARCHITECTURE",
        "GIT & GITHUB",
    ],
    skills: [
        { name: "HOSTINGER & DIGITALOCEAN", category: "DEPLOYMENT", level: "ADVANCED" },
        { name: "NODE.JS & EXPRESS", category: "BACKEND", level: "ADVANCED" },
        { name: "MONGODB & MONGOOSE", category: "DATABASE", level: "ADVANCED" },
        { name: "JAVASCRIPT / ES6+", category: "LANGUAGE", level: "ADVANCED" },
        { name: "REST API DESIGN", category: "BACKEND", level: "ADVANCED" },
        { name: "DATA STRUCTURES", category: "CORE CS", level: "ADVANCED" },
        { name: "GIT & GITHUB", category: "VERSION CONTROL", level: "ADVANCED" },
    ],
    projects: [
        {
            id: 1,
            title: "Tiered SaaS Application",
            description: "Full-stack web application with tiered access levels, secure authentication, and Express REST APIs.",
            tags: ["React", "Node.js", "Express", "MongoDB"],
            github: "https://github.com",
        },
        {
            id: 2,
            title: "Portfolio CMS Platform",
            description: "Dynamic content delivery system with modern schema validations and responsive Tailwind styling.",
            tags: ["React", "Tailwind CSS", "MongoDB"],
            github: "https://github.com",
        },
    ],
};
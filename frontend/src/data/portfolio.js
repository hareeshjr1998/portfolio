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
        {
            name: "HOSTINGER & DIGITALOCEAN",
            category: "DEPLOYMENT",
            level: "ADVANCED",
            description:
                "End-to-end production deployment with DigitalOcean VPS, Nginx, SSL, PM2, and Hostinger DNS configuration.",
            highlights: [
                "DigitalOcean VPS",
                "Nginx Reverse Proxy",
                "Certbot SSL",
                "PM2 Process Manager",
                "Hostinger DNS / A Records",
                "Ubuntu Server CLI"
            ]
        },
        {
            name: "NODE.JS & EXPRESS",
            category: "BACKEND",
            level: "ADVANCED",
            description:
                "Developed scalable REST APIs using Node.js and Express with modular route, controller, service, and database architectures. Integrated third-party APIs using Axios, implemented rate limiting and authentication, and handled request validation, query operations, error handling, and API workflows.",
            highlights: [
                "REST API Development",
                "Routes, Controllers & Modular Architecture",
                "Axios & Third-Party API Integration",
                "MongoDB Query & CRUD Operations",
                "Rate Limiting & API Security",
                "Authentication & JWT",
                "Middleware & Error Handling",
                "Async/Await & Based Operations"
            ]
        },
        {
            name: "MONGODB & MONGOOSE",
            category: "DATABASE",
            level: "ADVANCED",
            description:
                "Designed and implemented MongoDB schemas with Mongoose for backend applications. NoSQL data modeling, schema design, query optimization, validation, indexing, aggregation pipelines, and best practices for MongoDB architecture.",
            highlights: [
                "Mongoose Schemas",
                "Schema Validation",
                "Aggregation Pipelines",
                "Data Modeling",
                "NoSQL Architecture",
                "CRUD Operations",
                "Population & Relationships"
            ]
        }, {
            name: "JAVASCRIPT / ES6+",
            category: "LANGUAGE",
            level: "ADVANCED",
            description: "Strong understanding of modern JavaScript, asynchronous programming, ES6+ features, and application development.",
            highlights: [
                "Promises & Async/Await",
                "ES Modules",
                "Functional Programming",
                "Event Loop & Asynchronous Programming"
            ]
        },
        {
            name: "REST API DESIGN",
            category: "BACKEND",
            level: "ADVANCED",
            description: "Strong understanding of designing reliable REST APIs with proper HTTP methods, validation, error handling, and response structures.",
            highlights: [
                "RESTful Api",
                "Input Validation & Sanitization",
                "API Versioning",
                "Pagination & Filtering",
                "Error Handling"
            ]
        },

        {
            name: "DATA STRUCTURES",
            category: "CORE CS",
            level: "ADVANCED",
            description: "Strong understanding of common data structures and their practical use in developing efficient backend applications.",
            highlights: [
                "Arrays & Objects",
                "Map & Set",
                "Stacks & Queues",
                "Array Operations"
            ]

        },
        {
            name: "GIT & GITHUB",
            category: "VERSION CONTROL",
            level: "ADVANCED",
            description: "Strong experience with Git and GitHub for source control, collaboration, branch management, and application deployment workflows.",
            highlights: [
                "Branching & Merging",
                "Push & Pull Requests",
                "Repository Management",
                "GitHub Actions & CI/CD"
            ]
        }
    ],

    projects: [
        {
            id: 1,
            title: "CareerPro-AI",
            description:
                "Developed backend services for an AI-powered career platform supporting resume generation, LinkedIn optimization, interview preparation, and job tracking. Integrated OpenAI API to power AI-driven features and built REST APIs for managing user data, workflows, and automation processes.",
            tags: ["OpenAI API", "Postman", "Node.js", "REST APIs"]
        },
        {
            id: 2,
            title: "Inderact",
            description:
                "Built a scalable WhatsApp Business Automation Platform using Node.js, MongoDB, RabbitMQ, and Meta WhatsApp Cloud API. Designed asynchronous message processing, webhook integrations, and scheduled campaign delivery systems to handle high-volume messaging.",
            tags: ["Meta WhatsApp Business API", "RabbitMQ", "Node.js", "MongoDB", "Postman"]
        },
        {
            id: 3,
            title: "InDesk",
            description:
                "Built an employee task and workflow management platform enabling task assignment, progress tracking, status monitoring, and team collaboration. Developed workflow automation, real-time task updates, and performance tracking features.",
            tags: ["Node.js", "Express.js", "MongoDB", "Postman"]
        },
        {
            id: 4,
            title: "IndSpot",
            description:
                "Developed a scalable appointment booking and scheduling platform using Node.js, Express.js, and MongoDB. Implemented appointment scheduling workflows, user management, automated notifications, and real-time booking management features.",
            tags: ["Node.js", "Express.js", "MongoDB", "Postman"]
        },
        {
            id: 5,
            title: "Indmail",
            description:
                "Built a scalable Email Marketing and Campaign Automation Platform using Node.js, MongoDB, SMTP services, and Agenda.js. Designed scheduled email delivery, template management, campaign tracking, and background job processing systems.",
            tags: ["Node.js", "MongoDB", "Agenda.js", "SMTP Services", "Postman"]
        },
        {
            id: 6,
            title: "KellyGangs-AI",
            description:
                "Developed an end-to-end AI filmmaking platform that converts story ideas into cinematic movies through an automated production pipeline. Integrated AI-powered script writing, scene generation, character consistency, visual references, image-to-video generation, voice, music, and final video composition using Node.js, MongoDB, and Generative AI APIs.",
            tags: [
                "Generative AI",
                "OpenAI API",
                "Prompt Engineering",
                "AI Script Generation",
                "AI Image Generation",
                "AI Video Generation",
                "Node.js",
                "MongoDB",

            ]
        },

    ]

};
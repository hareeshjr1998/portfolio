export const getPortfolioDetails = async (req, res) => {
    try {
        const data = {
            tagline: ' BACKEND ENGINEER & SERVER ADMINISTRATOR',
            name: 'HAREESH JR.',
            status: 'AVAILABLE FOR HIRE',
            techStack: ['Node.js', 'Express', 'MongoDB', 'DigitalOcean', 'Hostinger', 'NGINX', 'PM2'],
        };

        return res.status(200).json({ success: true, data });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};
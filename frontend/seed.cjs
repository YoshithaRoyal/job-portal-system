const axios = require('axios');

async function seed() {
    try {
        const timestamp = Date.now();
        const email = `employer_${timestamp}@globaltech.com`;
        
        console.log("Registering test employer...");
        await axios.post('http://localhost:8081/api/auth/register', {
            email,
            password: 'password123',
            firstName: 'GlobalTech',
            lastName: 'Inc',
            role: 'EMPLOYER'
        });

        console.log("Logging in...");
        const loginRes = await axios.post('http://localhost:8081/api/auth/login', {
            email,
            password: 'password123'
        });
        
        const token = loginRes.data.token;
        const config = { headers: { Authorization: `Bearer ${token}` } };

        const jobs = [
            { title: 'Senior Frontend Developer', description: 'Looking for a React expert to lead our frontend team and build highly responsive interfaces.', location: 'Remote', skillsRequired: 'React, JavaScript, CSS, HTML5', salaryRange: '$120k - $150k', jobType: 'FULL_TIME' },
            { title: 'Backend Systems Engineer', description: 'Build scalable microservices handling massive traffic flows and database operations.', location: 'New York, NY', skillsRequired: 'Java, Spring Boot, MySQL, REST APIs', salaryRange: '$130k - $160k', jobType: 'FULL_TIME' },
            { title: 'UI/UX Designer', description: 'Design beautiful, dynamic web applications with an incredible user experience.', location: 'San Francisco, CA', skillsRequired: 'Figma, UI/UX, CSS architecture', salaryRange: '$90k - $120k', jobType: 'CONTRACT' },
            { title: 'Data Scientist', description: 'Analyze our portal data and build cutting-edge recommendation engines using modern ML tools.', location: 'London, UK', skillsRequired: 'Python, SQL, Machine Learning', salaryRange: '£80k - £100k', jobType: 'FULL_TIME' },
            { title: 'Customer Support Specialist', description: 'Help our users navigate the job portal seamlessly and manage tickets.', location: 'Remote', skillsRequired: 'Communication, Zendesk', salaryRange: '$40k - $50k', jobType: 'PART_TIME' }
        ];

        console.log("Posting jobs...");
        for (let job of jobs) {
            await axios.post('http://localhost:8081/api/jobs', job, config);
            console.log(`- Posted: ${job.title}`);
        }
        
        console.log("\nSuccess! Added sample jobs to the database.");
    } catch (error) {
        console.error("Seeding failed:", error.message, error.response?.data);
    }
}

seed();

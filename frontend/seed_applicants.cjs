const axios = require('axios');

async function seed() {
    try {
        const timestamp = Date.now();
        const seekerEmail = `seeker_${timestamp}@test.com`;
        
        console.log("Registering test seeker...");
        await axios.post('http://localhost:8081/api/auth/register', {
            email: seekerEmail,
            password: 'password123',
            firstName: 'Alice',
            lastName: 'Smith',
            role: 'SEEKER'
        });

        console.log("Logging in as seeker...");
        const loginRes = await axios.post('http://localhost:8081/api/auth/login', {
            email: seekerEmail,
            password: 'password123'
        });
        
        const token = loginRes.data.token;
        const config = { headers: { Authorization: `Bearer ${token}` } };

        console.log("Fetching active jobs...");
        const jobsRes = await axios.get('http://localhost:8081/api/jobs');
        const jobs = jobsRes.data;

        if (jobs.length > 0) {
            console.log("Applying to the first few jobs...");
            // Apply to up to 3 jobs
            for(let i = 0; i < Math.min(3, jobs.length); i++) {
                try {
                    await axios.post(`http://localhost:8081/api/applications/job/${jobs[i].id}`, {}, config);
                    console.log(`Successfully applied to: ${jobs[i].title}`);
                } catch(e) {
                    console.log(`Failed to apply to ${jobs[i].title}: ${e.message}`);
                }
            }
            console.log("\nSuccess! Added sample applications to the database.");
        } else {
            console.log("No jobs found to apply to.");
        }
    } catch (error) {
        console.error("Seeding failed:", error.message);
    }
}

seed();

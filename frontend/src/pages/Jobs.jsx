import React, { useState, useEffect } from 'react';
import api from '../services/api';
import JobCard from '../components/JobCard';
import { Search } from 'lucide-react';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async (search = '') => {
        setLoading(true);
        try {
            const endpoint = search ? `/jobs?search=${search}` : '/jobs';
            const { data } = await api.get(endpoint);
            setJobs(data);
        } catch (error) {
            console.error("Error fetching jobs", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(searchTerm);
    };

    const handleApply = async (jobId) => {
        try {
            await api.post(`/applications/job/${jobId}`);
            alert('Applied successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Error applying to job. You might have already applied or aren\'t logged in as a seeker.');
        }
    };

    return (
        <div className="page-container">
            <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>Explore Opportunities</h1>
            
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                <input 
                    type="text" 
                    placeholder="Search by job title..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ flex: 1, borderRadius: '2rem', paddingLeft: '1.5rem' }}
                />
                <button type="submit" className="btn btn-primary" style={{ borderRadius: '2rem' }}>
                    <Search size={18} /> Search
                </button>
            </form>

            {loading ? (
                <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading jobs...</div>
            ) : jobs.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>No jobs found for this criteria.</div>
            ) : (
                <div className="grid-layout">
                    {jobs.map(job => (
                        <div key={job.id} onClick={() => handleApply(job.id)}>
                            <JobCard job={job} onClick={() => {}} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Jobs;

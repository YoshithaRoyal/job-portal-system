import React from 'react';
import { MapPin, DollarSign, Briefcase } from 'lucide-react';

const JobCard = ({ job, onClick }) => {
    return (
        <div className="glass-panel" style={{ cursor: 'pointer', transition: 'transform 0.2s ease', position: 'relative', overflow: 'hidden' }}
             onClick={onClick}
             onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
             onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            
            {/* Accent border at top */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, var(--primary-color), var(--accent-color))' }}></div>
            
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', marginTop: '0.5rem' }}>{job.title}</h3>
            {/* If we loaded the employer profile we could show company name here, for now just show title and tags */}
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <MapPin size={16} style={{ marginRight: '0.5rem' }} /> {job.location || 'Remote'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <DollarSign size={16} style={{ marginRight: '0.5rem' }} /> {job.salaryRange || 'Not disclosed'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <Briefcase size={16} style={{ marginRight: '0.5rem' }} /> {job.jobType?.replace('_', ' ') || 'FULL TIME'}
                </div>
            </div>
            
            <p style={{ marginTop: '1rem', color: 'var(--text-main)', fontSize: '0.95rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {job.description}
            </p>
            
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <span style={{ color: 'var(--primary-color)', fontWeight: 500, fontSize: '0.9rem' }}>View Details &rarr;</span>
            </div>
        </div>
    );
};

export default JobCard;

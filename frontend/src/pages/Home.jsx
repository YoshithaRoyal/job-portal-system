import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Building, Users } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-container">
            <section className="hero-section">
                <h1 className="hero-title">Find Your Next Dream Job</h1>
                <p className="hero-subtitle">
                    Connect with top employers and discover opportunities that match your passion and skills.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/jobs" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.2rem' }}>
                        Browse Jobs <Search size={20} />
                    </Link>
                </div>
            </section>
            
            <section className="page-container" style={{ padding: '4rem 2rem' }}>
                <div className="grid-layout">
                    <div className="glass-panel" style={{ textAlign: 'center' }}>
                        <Building size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Top Companies</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Get hired by leading tech companies globally.</p>
                    </div>
                    <div className="glass-panel" style={{ textAlign: 'center' }}>
                        <Search size={48} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Smart Search</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Find relevant jobs fast using our smart filtering.</p>
                    </div>
                    <div className="glass-panel" style={{ textAlign: 'center' }}>
                        <Users size={48} color="#10b981" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Global Talent</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Join a thriving community of professionals.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

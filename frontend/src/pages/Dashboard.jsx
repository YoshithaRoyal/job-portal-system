import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Briefcase, Bell, FileText, Settings, UserCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const isEmployer = user?.role === 'ROLE_EMPLOYER';
    const [activeTab, setActiveTab] = useState(isEmployer ? 'Manage Jobs' : 'My Applications');

    return (
        <div className="page-container">
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>
                Welcome, {user?.email} 
                <span style={{fontSize: '1rem', padding: '0.2rem 0.5rem', background: 'var(--primary-color)', borderRadius: '1rem', verticalAlign: 'middle', marginLeft: '1rem'}}>
                    {user?.role}
                </span>
            </h1>

            <div style={{ display: 'flex', flexDirection: 'row', gap: '1.5rem', flexWrap: 'wrap' }}>
                <SidebarMenu isEmployer={isEmployer} activeTab={activeTab} setActiveTab={setActiveTab} />
                
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <div className="glass-panel">
                        {activeTab === 'Overview' && <Overview isEmployer={isEmployer} />}
                        {activeTab === 'Post a Job' && <PostJobForm />}
                        {activeTab === 'Manage Jobs' && <ManageJobs />}
                        {activeTab === 'My Applications' && <MyApplications />}
                        {activeTab === 'My Profile' && <SeekerProfileView />}
                        {activeTab === 'Notifications' && <NotificationsView />}
                        {activeTab === 'Settings' && <p>Settings coming soon...</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ResumeUpload = () => {
    const [file, setFile] = useState(null);
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);
        try {
            await api.post('/resume/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setMsg('Resume uploaded successfully. Future applications will use this resume.');
            setFile(null);
            document.getElementById('resume-file-input').value = '';
        } catch (error) {
            setMsg('Error uploading resume: ' + (error.response?.data?.message || 'Server error'));
        }
        setLoading(false);
    };

    return (
        <div style={{ marginTop: '1rem' }}>
            <h3 style={{marginBottom: '0.5rem'}}>Upload Global Resume</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>Upload your latest PDF resume. Employers will automatically receive a copy whenever you apply for a job.</p>
            <form onSubmit={handleUpload} style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <input id="resume-file-input" type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files[0])} style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '0.25rem', color: 'var(--text-main)', border: '1px solid var(--border-color)', maxWidth: '100%' }} />
                <button type="submit" className="btn btn-primary" disabled={!file || loading}>{loading ? 'Uploading...' : 'Upload File'}</button>
            </form>
            {msg && <p style={{ marginTop: '1rem', color: msg.includes('Error') ? 'var(--error-color)' : 'var(--primary-color)' }}>{msg}</p>}
        </div>
    );
};

const SeekerProfileView = () => {
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState({ bio: '', skills: '', contactNumber: '', resumeUrl: '' });
    const [msg, setMsg] = useState('');

    useEffect(() => {
        api.get('/profiles/seeker').then(res => {
            if (res.data) setProfile(res.data);
        }).catch(console.error);
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            await api.put('/profiles/seeker', profile);
            setMsg('Profile updated successfully!');
        } catch (error) {
            setMsg('Error updating profile');
        }
    };

    return (
        <div className="fade-in">
            <h2>My Profile</h2>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px', background: 'var(--surface-color)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                    <h3>Personal Information</h3>
                    <p style={{marginTop:'1rem', color: 'var(--text-muted)'}}>Name: <span style={{color: 'var(--text-main)'}}>{user?.firstName} {user?.lastName}</span></p>
                    <p style={{color: 'var(--text-muted)'}}>Email: <span style={{color: 'var(--text-main)'}}>{user?.email}</span></p>
                    
                    <form onSubmit={handleSave} style={{ marginTop: '1.5rem' }}>
                        <div className="form-group">
                            <label className="form-label">Contact Number</label>
                            <input type="text" value={profile.contactNumber || ''} onChange={e => setProfile({...profile, contactNumber: e.target.value})} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Skills</label>
                            <input type="text" placeholder="E.g. Java, React, SQL" value={profile.skills || ''} onChange={e => setProfile({...profile, skills: e.target.value})} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Bio</label>
                            <textarea rows="4" value={profile.bio || ''} onChange={e => setProfile({...profile, bio: e.target.value})}></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Save Profile</button>
                        {msg && <p style={{marginTop: '1rem', color: msg.includes('Error') ? 'var(--error-color)' : 'var(--primary-color)'}}>{msg}</p>}
                    </form>
                </div>
                
                <div style={{ flex: '1 1 300px' }}>
                    <div style={{ background: 'var(--surface-color)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                        <h3>My Resume</h3>
                        {profile.resumeUrl ? (
                            <div style={{marginTop: '1rem'}}>
                                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{display: 'inline-block', padding: '0.5rem 1rem', textDecoration: 'none', color: 'var(--primary-color)', border: '1px solid var(--primary-color)', borderRadius: '0.25rem'}}>View Uploaded Resume</a>
                            </div>
                        ) : (
                            <p style={{marginTop: '1rem', color: 'var(--text-muted)'}}>No resume uploaded yet.</p>
                        )}
                        <hr style={{margin: '1.5rem 0', borderColor: 'var(--border-color)'}} />
                        <ResumeUpload />
                    </div>
                </div>
            </div>
        </div>
    );
};

const NotificationsView = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        const { data } = await api.get('/notifications');
        setNotifications(data);
    };

    const markAsRead = async (id) => {
        await api.put(`/notifications/${id}/read`);
        fetchNotifications();
    };

    return (
        <div className="fade-in">
            <h2>Your Notifications</h2>
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {notifications.length === 0 ? <p style={{color: 'var(--text-muted)'}}>No notifications available.</p> : null}
                {notifications.map(notif => (
                    <div key={notif.id} style={{ padding: '1rem', background: notif.read ? 'rgba(255,255,255,0.05)' : 'rgba(56, 189, 248, 0.1)', border: notif.read ? '1px solid var(--border-color)' : '1px solid var(--primary-color)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ color: 'var(--text-main)', margin: 0 }}>{notif.message}</p>
                        </div>
                        {!notif.read && <button className="btn btn-secondary" onClick={() => markAsRead(notif.id)}>Mark Read</button>}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Sub-components
const Overview = ({ isEmployer }) => {
    const [stats, setStats] = useState({ jobs: 0, candidates: 0, applications: 0 });
    const [unread, setUnread] = useState(0);

    useEffect(() => {
        api.get('/notifications').then(res => setUnread(res.data.filter(n => !n.read).length)).catch(console.error);
        if (isEmployer) {
            api.get('/applications/employer/stats').then(res => setStats(res.data)).catch(console.error);
        } else {
            api.get('/applications/seeker/stats').then(res => setStats(res.data)).catch(console.error);
        }
    }, [isEmployer]);

    return (
        <>
            <h2>Overview</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
                {isEmployer 
                    ? "Here you can manage your posted jobs, view applications, and update company profile."
                    : "Here you can manage your seeker profile, track your job applications, and update your resume."}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                <StatCard title={isEmployer ? "Active Jobs" : "Applications"} value={isEmployer ? stats.jobs : stats.applications} icon={<Briefcase />} />
                <StatCard title="Unread Notifications" value={unread} icon={<Bell />} />
                {isEmployer && <StatCard title="Total Candidates" value={stats.candidates} icon={<UserCircle />} />}
            </div>
        </>
    );
};

const PostJobForm = () => {
    const [formData, setFormData] = useState({ title: '', description: '', location: '', skillsRequired: '', experience: '', salaryRange: '', jobType: 'FULL_TIME' });
    const [msg, setMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/jobs', formData);
            setMsg('Job Posted Successfully!');
            setFormData({ title: '', description: '', location: '', skillsRequired: '', experience: '', salaryRange: '', jobType: 'FULL_TIME' });
        } catch (error) {
            setMsg('Error posting job');
        }
    }

    return (
        <div>
            <h2>Post a New Job</h2>
            {msg && <p style={{ color: 'var(--success-color)', margin: '1rem 0' }}>{msg}</p>}
            <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
                <div className="form-group"><label className="form-label">Title</label><input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Description</label><textarea required rows="4" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea></div>
                <div className="form-group"><label className="form-label">Location</label><input type="text" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Skills Required</label><input type="text" placeholder="e.g. React, Java, MySQL" required value={formData.skillsRequired} onChange={e => setFormData({...formData, skillsRequired: e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Experience Required</label><input type="text" placeholder="e.g. 2-4 Years" required value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Salary Range</label><input type="text" value={formData.salaryRange} onChange={e => setFormData({...formData, salaryRange: e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Job Type</label>
                    <select value={formData.jobType} onChange={e => setFormData({...formData, jobType: e.target.value})}>
                        <option value="FULL_TIME">Full Time</option><option value="PART_TIME">Part Time</option><option value="CONTRACT">Contract</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">Post Job</button>
            </form>
        </div>
    )
};

const ManageJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [viewingApplicants, setViewingApplicants] = useState(null); // stores {job, apps}
    const [editingJob, setEditingJob] = useState(null);

    const fetchJobs = () => {
        api.get('/jobs/employer').then(res => setJobs(res.data)).catch(console.error);
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this job?')) {
            await api.delete('/jobs/' + id);
            fetchJobs();
        }
    };

    const handleViewApplicants = async (job) => {
        const { data } = await api.get('/applications/job/' + job.id);
        setViewingApplicants({ job, apps: data });
    };

    const updateAppStatus = async (appId, status) => {
        await api.put(`/applications/${appId}/status?status=${status}`);
        // update local state
        setViewingApplicants(prev => ({
           ...prev, apps: prev.apps.map(a => a.id === appId ? { ...a, status } : a)
        }));
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/jobs/' + editingJob.id, editingJob);
            setEditingJob(null);
            fetchJobs();
        } catch (error) {
            console.error(error);
            alert("Error updating job");
        }
    };

    if (editingJob) {
        return (
            <div>
                <h2>Edit Job</h2>
                <form onSubmit={handleEditSubmit} style={{ marginTop: '1rem' }}>
                    <div className="form-group"><label className="form-label">Title</label><input type="text" required value={editingJob.title} onChange={e => setEditingJob({...editingJob, title: e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Description</label><textarea required rows="4" value={editingJob.description} onChange={e => setEditingJob({...editingJob, description: e.target.value})}></textarea></div>
                    <div className="form-group"><label className="form-label">Location</label><input type="text" required value={editingJob.location} onChange={e => setEditingJob({...editingJob, location: e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Skills Required</label><input type="text" required value={editingJob.skillsRequired || ''} onChange={e => setEditingJob({...editingJob, skillsRequired: e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Experience Required</label><input type="text" required value={editingJob.experience || ''} onChange={e => setEditingJob({...editingJob, experience: e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Salary Range</label><input type="text" value={editingJob.salaryRange || ''} onChange={e => setEditingJob({...editingJob, salaryRange: e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Job Type</label>
                        <select value={editingJob.jobType} onChange={e => setEditingJob({...editingJob, jobType: e.target.value})}>
                            <option value="FULL_TIME">Full Time</option><option value="PART_TIME">Part Time</option><option value="CONTRACT">Contract</option>
                        </select>
                    </div>
                    <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
                        <button type="submit" className="btn btn-primary">Save Changes</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setEditingJob(null)}>Cancel</button>
                    </div>
                </form>
            </div>
        );
    }

    if (viewingApplicants) {
        const { job, apps } = viewingApplicants;
        return (
            <div>
                <button onClick={() => setViewingApplicants(null)} className="btn btn-secondary" style={{marginBottom: '1rem'}}>
                    &larr; Back to Jobs
                </button>
                <h2>Applicants for {job.title}</h2>
                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {apps.length === 0 ? <p>No applicants yet.</p> : apps.map(app => (
                        <div key={app.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{color: 'var(--primary-color)'}}>{app.seeker?.firstName} {app.seeker?.lastName}</h3>
                                <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Email: {app.seeker?.email}</p>
                                <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Status: {app.status}</p>
                                {app.resumeUrl ? (
                                    <a href={app.resumeUrl} target="_blank" rel="noreferrer" style={{fontSize: '0.9rem', color: 'var(--primary-color)'}}>Download Resume</a>
                                ) : (
                                    <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>No resume uploaded</p>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <button className="btn btn-primary" style={{padding: '0.5rem 1rem'}} onClick={() => updateAppStatus(app.id, 'SHORTLISTED')}>Shortlist</button>
                                <button className="btn btn-secondary" style={{padding: '0.5rem 1rem', borderColor: 'var(--error-color)', color: 'var(--error-color)'}} onClick={() => updateAppStatus(app.id, 'REJECTED')}>Reject</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <h2>Manage Your Jobs</h2>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {jobs.length === 0 ? <p>No jobs posted yet.</p> : jobs.map(job => (
                    <div key={job.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <h3 style={{color: 'var(--primary-color)'}}>{job.title}</h3>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>{job.location} • {job.jobType}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <button className="btn btn-secondary" style={{padding: '0.5rem'}} onClick={() => setEditingJob(job)}>Edit</button>
                            <button className="btn btn-primary" style={{padding: '0.5rem'}} onClick={() => handleViewApplicants(job)}>Applicants</button>
                            <button className="btn btn-secondary" style={{padding: '0.5rem', borderColor: 'var(--error-color)', color: 'var(--error-color)'}} onClick={() => handleDelete(job.id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};

const MyApplications = () => {
    const [apps, setApps] = useState([]);
    
    const fetchApps = () => {
        api.get('/applications/seeker').then(res => setApps(res.data)).catch(console.error);
    };

    useEffect(() => {
        fetchApps();
    }, []);

    const handleWithdraw = async (id) => {
        if (confirm("Are you sure you want to withdraw this application?")) {
            try {
                await api.delete('/applications/' + id);
                fetchApps();
            } catch (error) {
                console.error("Failed to withdraw application", error);
            }
        }
    };

    return (
        <div>
            <h2>My Applications</h2>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {apps.length === 0 ? <p>You haven't applied to any jobs yet.</p> : apps.map(app => (
                    <div key={app.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{color: 'var(--primary-color)'}}>{app.job?.title || 'Unknown Job'}</h3>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Applied on: {new Date(app.appliedAt).toLocaleDateString()}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <span style={{ padding: '0.3rem 0.6rem', borderRadius: '1rem', background: app.status === 'PENDING' ? '#fbbf24' : (app.status === 'REJECTED' ? '#ef4444' : '#10b981'), color: '#fff', fontSize: '0.8rem' }}>
                                {app.status}
                            </span>
                            <button onClick={() => handleWithdraw(app.id)} className="btn btn-secondary" style={{padding: '0.3rem 0.5rem', fontSize: '0.8rem', color: 'var(--error-color)', borderColor: 'var(--error-color)'}}>
                                Withdraw
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};

const StatCard = ({ title, value, icon }) => (
    <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ padding: '1rem', background: 'var(--surface-color)', borderRadius: '0.5rem', color: 'var(--primary-color)' }}>{icon}</div>
        <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{title}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</div>
        </div>
    </div>
);

const SidebarMenu = ({ isEmployer, activeTab, setActiveTab }) => {
    const menuItems = isEmployer ? [
        { label: 'Overview', icon: <UserCircle size={20} /> },
        { label: 'Post a Job', icon: <Briefcase size={20} /> },
        { label: 'Manage Jobs', icon: <FileText size={20} /> },
        { label: 'Notifications', icon: <Bell size={20} /> },
    ] : [
        { label: 'Overview', icon: <UserCircle size={20} /> },
        { label: 'My Applications', icon: <FileText size={20} /> },
        { label: 'My Profile', icon: <Settings size={20} /> },
        { label: 'Notifications', icon: <Bell size={20} /> },
    ];

    return (
        <div className="glass-panel" style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '0.5rem', height: 'fit-content' }}>
            {menuItems.map((item, idx) => (
                <button key={idx} onClick={() => setActiveTab(item.label)} style={{ 
                    display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', 
                    background: activeTab === item.label ? 'var(--surface-hover)' : 'transparent', 
                    color: 'var(--text-main)', border: 'none', 
                    borderRadius: '0.5rem', cursor: 'pointer', textAlign: 'left',
                    transition: 'background 0.2s', width: '100%'
                }}>
                    <span style={{ color: 'var(--primary-color)' }}>{item.icon}</span>
                    {item.label}
                </button>
            ))}
        </div>
    );
};

export default Dashboard;

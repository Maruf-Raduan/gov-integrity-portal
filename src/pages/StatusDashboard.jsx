import { useState, useEffect } from 'react';
import { Search, Info, Clock, CheckCircle2, AlertCircle, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function StatusDashboard() {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        // Load complaints from mock DB
        const allComplaints = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
        // Filter for current user and sort by newest first
        const userComplaints = allComplaints
            .filter(c => c.userId === user?.id)
            .reverse();
        setComplaints(userComplaints);
    }, [user]);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const getStatusConfig = (status) => {
        switch (status) {
            case 'pending':
                return { color: 'var(--status-pending)', icon: <Clock size={18} />, text: 'Pending Review', bg: 'rgba(251, 191, 36, 0.1)' };
            case 'review':
                return { color: 'var(--status-review)', icon: <Info size={18} />, text: 'Under Initial Review', bg: 'rgba(59, 130, 246, 0.1)' };
            case 'investigating':
                return { color: 'var(--status-investigating)', icon: <AlertCircle size={18} />, text: 'Active Investigation', bg: 'rgba(236, 72, 153, 0.1)' };
            case 'resolved':
            default:
                return { color: 'var(--status-resolved)', icon: <CheckCircle2 size={18} />, text: 'Resolved / Closed', bg: 'rgba(16, 185, 129, 0.1)' };
        }
    };

    return (
        <div className="container" style={{ padding: '3rem 1.5rem', minHeight: 'calc(100vh - 80px)' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Header */}
                <div style={{ marginBottom: '3rem', textAlign: 'center' }} className="animate-fade-in">
                    <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>My Reports Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {user?.name?.split(' ')[0]}. Here you can track the real-time status of your submitted reports.</p>
                </div>

                {/* Complaints List */}
                <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    {complaints.length === 0 ? (
                        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', marginBottom: '1.5rem' }}>
                                <FileText size={32} color="var(--text-muted)" />
                            </div>
                            <h3>No Reports Found</h3>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: '2rem' }}>You haven't submitted any complaints yet.</p>
                            <Link to="/submit" className="btn btn-primary">File a New Report</Link>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}>
                                <span>{complaints.length} Active Report{complaints.length !== 1 ? 's' : ''}</span>
                            </div>

                            {complaints.map((complaint) => {
                                const isExpanded = expandedId === complaint.trackingId;
                                const statusConfig = getStatusConfig(complaint.status);

                                return (
                                    <div key={complaint.trackingId} className="glass-panel" style={{
                                        overflow: 'hidden',
                                        borderLeft: `4px solid ${statusConfig.color}`,
                                        transition: 'all 0.3s ease'
                                    }}>
                                        {/* Header Summary (Clickable) */}
                                        <div
                                            onClick={() => toggleExpand(complaint.trackingId)}
                                            style={{
                                                padding: '1.5rem 2rem',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                flexWrap: 'wrap',
                                                gap: '1rem',
                                                background: isExpanded ? 'rgba(255,255,255,0.02)' : 'transparent'
                                            }}
                                        >
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                                    <span className="gradient-text" style={{ fontWeight: '700', letterSpacing: '1px' }}>{complaint.trackingId}</span>
                                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{complaint.submissionDate}</span>
                                                </div>
                                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{complaint.title}</h3>
                                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                                    <FileText size={14} /> {complaint.department}
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                                <div style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                                    background: statusConfig.bg,
                                                    color: statusConfig.color,
                                                    padding: '0.5rem 1rem', borderRadius: '99px',
                                                    fontWeight: '600', fontSize: '0.875rem'
                                                }}>
                                                    {statusConfig.icon}
                                                    {statusConfig.text}
                                                </div>
                                                <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}>
                                                    {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Expandable Details & Timeline */}
                                        {isExpanded && (
                                            <div style={{ padding: '0 2rem 2rem 2rem', borderTop: '1px solid var(--border-color)' }}>
                                                <div style={{ marginTop: '2rem', marginBottom: '3rem' }}>
                                                    <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Complaint Details</h4>
                                                    <p style={{ color: 'var(--text-primary)', lineHeight: '1.6', background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                                                        {complaint.description}
                                                    </p>
                                                </div>

                                                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Investigation Timeline</h4>
                                                <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                                                    <div style={{ position: 'absolute', left: '7px', top: 0, bottom: 0, width: '2px', background: 'var(--border-color)' }}></div>

                                                    {complaint.updates && complaint.updates.map((update, idx) => (
                                                        <div key={idx} style={{ position: 'relative', marginBottom: '2rem', display: 'flex', gap: '1.5rem', opacity: idx === complaint.updates.length - 1 ? 1 : 0.6 }}>
                                                            <div style={{ position: 'absolute', left: '-2rem', width: '16px', height: '16px', borderRadius: '50%', background: idx === complaint.updates.length - 1 ? 'var(--accent-primary)' : 'var(--bg-tertiary)', border: `2px solid ${idx === complaint.updates.length - 1 ? 'var(--accent-primary)' : 'var(--text-muted)'}`, zIndex: 2 }}></div>

                                                            <div style={{ minWidth: '100px', fontWeight: '500', color: idx === complaint.updates.length - 1 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                                                                {update.date}
                                                            </div>

                                                            <div style={{ background: idx === complaint.updates.length - 1 ? 'rgba(255,255,255,0.03)' : 'transparent', padding: idx === complaint.updates.length - 1 ? '1rem' : '0', borderRadius: '12px', flex: 1 }}>
                                                                <p style={{ margin: 0 }}>{update.text}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

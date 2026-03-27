import { useState, useEffect } from 'react';
import { Search, Info, Clock, CheckCircle2, AlertCircle, FileText, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function StatusDashboard() {
    const { user } = useAuth();
    const [allComplaints, setAllComplaints] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    useEffect(() => {
        const all = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
        const userComplaints = all.filter(c => c.userId === user?.id).reverse();
        setAllComplaints(userComplaints);
    }, [user]);

    const getStatusConfig = (status) => {
        switch (status) {
            case 'pending':       return { color: 'var(--status-pending)',       icon: <Clock size={16} />,       text: 'Pending Review' };
            case 'review':        return { color: 'var(--status-review)',        icon: <Info size={16} />,        text: 'Under Initial Review' };
            case 'investigating': return { color: 'var(--status-investigating)', icon: <AlertCircle size={16} />, text: 'Active Investigation' };
            case 'resolved':
            default:              return { color: 'var(--status-resolved)',      icon: <CheckCircle2 size={16} />, text: 'Resolved / Closed' };
        }
    };

    const CATEGORY_LABELS = {
        misconduct: 'Professional Misconduct',
        bribery:    'Demand for Bribe',
        negligence: 'Dereliction of Duty',
        harassment: 'Harassment / Abuse',
        other:      'Other',
    };

    const filtered = allComplaints.filter(c => {
        const q = searchQuery.toLowerCase();
        const matchesSearch = !q || c.title?.toLowerCase().includes(q) || c.trackingId?.toLowerCase().includes(q) || c.department?.toLowerCase().includes(q);
        const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
        const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
        return matchesSearch && matchesStatus && matchesCategory;
    });

    return (
        <div className="container" style={{ padding: '3rem 1.5rem', minHeight: 'calc(100vh - 80px)' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Header */}
                <div style={{ marginBottom: '2rem', textAlign: 'center' }} className="animate-fade-in">
                    <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>My Reports Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {user?.name?.split(' ')[0]}. Track the real-time status of your submitted reports.</p>
                </div>

                {/* Search & Filters */}
                <div className="glass-panel animate-fade-in" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                    {/* Search */}
                    <div style={{ flex: '1', minWidth: '180px', position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by title, ID, department…"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="input-field"
                            style={{ paddingLeft: '2.5rem', padding: '0.6rem 1rem 0.6rem 2.5rem', fontSize: '0.9rem' }}
                        />
                    </div>
                    {/* Status filter */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                            className="input-field" style={{ padding: '0.6rem 1rem', fontSize: '0.875rem', width: 'auto', appearance: 'none' }}>
                            <option value="all">All Statuses</option>
                            <option value="review">Under Review</option>
                            <option value="investigating">Investigating</option>
                            <option value="resolved">Resolved</option>
                            <option value="pending">Pending</option>
                        </select>
                    </div>
                    {/* Category filter */}
                    <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
                        className="input-field" style={{ padding: '0.6rem 1rem', fontSize: '0.875rem', width: 'auto', appearance: 'none' }}>
                        <option value="all">All Categories</option>
                        {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                            <option key={val} value={val}>{label}</option>
                        ))}
                    </select>
                </div>

                {/* Complaints List */}
                <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    {filtered.length === 0 ? (
                        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', marginBottom: '1.5rem' }}>
                                <FileText size={32} color="var(--text-muted)" />
                            </div>
                            <h3>{allComplaints.length === 0 ? 'No Reports Found' : 'No matches found'}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: '2rem' }}>
                                {allComplaints.length === 0 ? "You haven't submitted any complaints yet." : 'Try adjusting your search or filters.'}
                            </p>
                            {allComplaints.length === 0 && <Link to="/submit" className="btn btn-primary">File a New Report</Link>}
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', padding: '0 0.5rem' }}>
                                {filtered.length} of {allComplaints.length} report{allComplaints.length !== 1 ? 's' : ''}
                            </span>
                            {filtered.map((complaint) => {
                                const statusConfig = getStatusConfig(complaint.status);
                                return (
                                    <Link
                                        key={complaint.trackingId}
                                        to={`/complaint/${complaint.trackingId}`}
                                        style={{ textDecoration: 'none', color: 'inherit' }}
                                    >
                                        <div className="glass-panel" style={{
                                            padding: '1.5rem 2rem',
                                            borderLeft: `4px solid ${statusConfig.color}`,
                                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                            cursor: 'pointer'
                                        }}
                                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = ''; }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                                                <div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.4rem' }}>
                                                        <span className="gradient-text" style={{ fontWeight: '700', letterSpacing: '1px', fontSize: '0.9rem' }}>{complaint.trackingId}</span>
                                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{complaint.submissionDate}</span>
                                                    </div>
                                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{complaint.title}</h3>
                                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>{complaint.department}</p>
                                                </div>
                                                <div style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                                    background: `${statusConfig.color}22`, color: statusConfig.color,
                                                    padding: '0.4rem 1rem', borderRadius: '99px', fontWeight: '600', fontSize: '0.8rem', flexShrink: 0
                                                }}>
                                                    {statusConfig.icon} {statusConfig.text}
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

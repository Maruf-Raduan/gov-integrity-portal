import { useState, useEffect } from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const STATUSES = [
    { value: 'review',        label: 'Under Initial Review' },
    { value: 'investigating', label: 'Active Investigation' },
    { value: 'resolved',      label: 'Resolved / Closed' },
    { value: 'pending',       label: 'Pending Review' },
];

const STATUS_COLORS = {
    review:        'var(--status-review)',
    investigating: 'var(--status-investigating)',
    resolved:      'var(--status-resolved)',
    pending:       'var(--status-pending)',
};

export default function AdminDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        if (!user?.isAdmin) { navigate('/'); return; }
        loadComplaints();
    }, [user, navigate]);

    const loadComplaints = () => {
        const all = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
        setComplaints([...all].reverse());
    };

    const updateStatus = (trackingId, newStatus) => {
        const all = JSON.parse(localStorage.getItem('govPortalComplaints') || '[]');
        const updated = all.map(c => {
            if (c.trackingId !== trackingId) return c;
            return {
                ...c,
                status: newStatus,
                updates: [
                    ...(c.updates || []),
                    {
                        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                        text: `Status updated to: ${STATUSES.find(s => s.value === newStatus)?.label}`
                    }
                ]
            };
        });
        localStorage.setItem('govPortalComplaints', JSON.stringify(updated));
        loadComplaints();
        showToast('Status updated successfully', 'success');
    };

    const filtered = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <ShieldCheck size={28} color="var(--accent-primary)" />
                        <h1 style={{ fontSize: '2rem', margin: 0 }}>Admin Panel</h1>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Manage and update all complaint statuses.</p>
                </div>
                <button onClick={loadComplaints} className="btn btn-secondary" style={{ gap: '0.5rem' }}>
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            {/* Filter Bar */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {['all', ...STATUSES.map(s => s.value)].map(val => (
                    <button key={val} onClick={() => setFilter(val)}
                        style={{
                            padding: '0.5rem 1.1rem', borderRadius: '99px', border: '1px solid',
                            cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                            background: filter === val ? 'var(--accent-primary)' : 'transparent',
                            borderColor: filter === val ? 'var(--accent-primary)' : 'var(--border-color)',
                            color: filter === val ? 'white' : 'var(--text-secondary)',
                            transition: 'all 0.2s'
                        }}>
                        {val === 'all' ? `All (${complaints.length})` : STATUSES.find(s => s.value === val)?.label}
                    </button>
                ))}
            </div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
                {STATUSES.map(s => {
                    const count = complaints.filter(c => c.status === s.value).length;
                    return (
                        <div key={s.value} className="glass-panel" style={{ padding: '1.25rem', textAlign: 'center' }}>
                            <p style={{ color: STATUS_COLORS[s.value], fontWeight: '800', fontSize: '2rem', margin: 0 }}>{count}</p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.25rem', margin: 0 }}>{s.label}</p>
                        </div>
                    );
                })}
            </div>

            {/* Complaints Table */}
            {filtered.length === 0 ? (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No complaints found.
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filtered.map(c => (
                        <div key={c.trackingId} className="glass-panel" style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ flex: 1, minWidth: '200px' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                                    <span className="gradient-text" style={{ fontWeight: '700', letterSpacing: '1px', fontSize: '0.9rem' }}>{c.trackingId}</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{c.submissionDate}</span>
                                    {c.isAnonymous && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '0.1rem 0.5rem', borderRadius: '99px', border: '1px solid var(--border-color)' }}>Anonymous</span>}
                                </div>
                                <p style={{ fontWeight: '600', margin: '0 0 0.25rem 0' }}>{c.title}</p>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>{c.department}</p>
                            </div>

                            {/* Status Selector */}
                            <select
                                value={c.status}
                                onChange={(e) => updateStatus(c.trackingId, e.target.value)}
                                style={{
                                    padding: '0.5rem 1rem', borderRadius: '8px', border: `1px solid ${STATUS_COLORS[c.status]}`,
                                    background: 'var(--bg-tertiary)', color: STATUS_COLORS[c.status],
                                    fontWeight: '600', cursor: 'pointer', fontSize: '0.875rem', outline: 'none'
                                }}
                            >
                                {STATUSES.map(s => (
                                    <option key={s.value} value={s.value} style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)' }}>
                                        {s.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
